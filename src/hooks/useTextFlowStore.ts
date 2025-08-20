// TextFlow - Zustand Store for Application State Management
// Manages text processing state, preferences, and UI state

import { useCallback } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';
import { TextProcessingOptions, ProcessingResult, formatText, validateInput, DEFAULT_OPTIONS } from '../utils/textProcessor';
import { getPreferences, saveDefaultOptions, addToRecentTexts, getRecentTexts } from '../utils/localStorage';

interface TextFlowState {
  // Text content
  inputText: string;
  formattedText: string;
  
  // Processing state
  isProcessing: boolean;
  processingResult: ProcessingResult | null;
  processingError: string | null;
  
  // Options
  options: TextProcessingOptions;
  
  // UI state
  activeTab: 'input' | 'preview'; // For mobile view
  showOptions: boolean;
  recentTexts: string[];
  
  // Statistics
  statistics: {
    characterCount: number;
    wordCount: number;
    sentenceCount: number;
    paragraphCount: number;
    processingTime: number;
  };
  
  // Actions
  setInputText: (text: string) => void;
  setOptions: (options: Partial<TextProcessingOptions>) => void;
  processText: () => void;
  clearText: () => void;
  setActiveTab: (tab: 'input' | 'preview') => void;
  toggleOptions: () => void;
  loadRecentTexts: () => void;
  loadPreferences: () => void;
  saveCurrentOptions: () => void;
  copyToClipboard: () => Promise<boolean>;
  downloadAsFile: () => void;
}

export const useTextFlowStore = create<TextFlowState>((set, get) => ({
  // Initial state
  inputText: '',
  formattedText: '',
  isProcessing: false,
  processingResult: null,
  processingError: null,
  options: DEFAULT_OPTIONS,
  activeTab: 'input',
  showOptions: false,
  recentTexts: [],
  statistics: {
    characterCount: 0,
    wordCount: 0,
    sentenceCount: 0,
    paragraphCount: 0,
    processingTime: 0,
  },

  // Actions
  setInputText: (text: string) => {
    set({ inputText: text, processingError: null });
    
    // Auto-process if text is not empty
    if (text.trim()) {
      // Debounce processing
      const timeoutId = setTimeout(() => {
        get().processText();
      }, 300);
      
      // Store timeout ID for potential cleanup
      (window as any).textFlowProcessingTimeout = timeoutId;
    } else {
      set({ formattedText: '', processingResult: null });
    }
  },

  setOptions: (newOptions: Partial<TextProcessingOptions>) => {
    const currentOptions = get().options;
    const updatedOptions = { ...currentOptions, ...newOptions };
    
    set({ options: updatedOptions });
    
    // Re-process if there's input text
    const { inputText } = get();
    if (inputText.trim()) {
      setTimeout(() => get().processText(), 100);
    }
  },

  processText: () => {
    const { inputText, options } = get();
    
    // Clear any pending processing
    if ((window as any).textFlowProcessingTimeout) {
      clearTimeout((window as any).textFlowProcessingTimeout);
    }
    
    if (!inputText.trim()) {
      set({ 
        formattedText: '', 
        processingResult: null, 
        processingError: null,
        isProcessing: false 
      });
      return;
    }
    
    // Validate input
    const validation = validateInput(inputText);
    if (!validation.isValid) {
      set({ 
        processingError: validation.error || 'Invalid input',
        isProcessing: false 
      });
      return;
    }
    
    set({ isProcessing: true, processingError: null });
    
    // Use setTimeout to allow UI to update
    setTimeout(() => {
      try {
        const result = formatText(inputText, options);
      
      // Calculate statistics
      const statistics = {
        characterCount: inputText.length,
        wordCount: inputText.trim() ? inputText.trim().split(/\s+/).length : 0,
        sentenceCount: result.sentenceCount || 0,
        paragraphCount: result.paragraphCount || 0,
        processingTime: result.processingTime || 0,
      };
      
      set({
        formattedText: result.formattedText,
        processingResult: result,
        statistics,
        isProcessing: false,
        processingError: null,
      });
        
        // Add to recent texts if processing was successful
        if (result.formattedText && inputText.length <= 500) {
          addToRecentTexts(inputText);
          get().loadRecentTexts();
        }
      } catch (error) {
        set({ 
          processingError: error instanceof Error ? error.message : 'Processing failed',
          isProcessing: false 
        });
      }
    }, 50);
  },

  clearText: () => {
    set({ 
      inputText: '', 
      formattedText: '', 
      processingResult: null, 
      processingError: null,
      isProcessing: false
    });
  },

  setActiveTab: (tab: 'input' | 'preview') => {
    set({ activeTab: tab });
  },

  toggleOptions: () => {
    set(state => ({ showOptions: !state.showOptions }));
  },

  loadRecentTexts: () => {
    const recentTexts = getRecentTexts();
    set({ recentTexts });
  },

  loadPreferences: () => {
    const prefs = getPreferences();
    set({ 
      options: prefs.defaultOptions,
      recentTexts: prefs.recentTexts 
    });
  },

  saveCurrentOptions: () => {
    const { options } = get();
    saveDefaultOptions(options);
  },

  copyToClipboard: async (): Promise<boolean> => {
    const { formattedText } = get();
    
    if (!formattedText) {
      return false;
    }
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formattedText);
        return true;
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = formattedText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        return success;
      }
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      return false;
    }
  },

  downloadAsFile: () => {
    const { formattedText, processingResult } = get();
    
    if (!formattedText) {
      return;
    }
    
    try {
      const blob = new Blob([formattedText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      
      // Generate filename with timestamp
      const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
      const stats = processingResult ? `_${processingResult.paragraphCount}p_${processingResult.sentenceCount}s` : '';
      link.download = `textflow_formatted_${timestamp}${stats}.txt`;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the URL object
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download file:', error);
    }
  },
}));

// Selector hooks for better performance
export const useInputText = () => useTextFlowStore((state) => state.inputText);
export const useFormattedText = () => useTextFlowStore((state) => state.formattedText);
export const useProcessingStatus = () => useTextFlowStore((state) => state.isProcessing);
export const useProcessingOptions = () => useTextFlowStore((state) => state.options);
export const useActiveTab = () => useTextFlowStore((state) => state.activeTab);
export const useShowOptions = () => useTextFlowStore((state) => state.showOptions);
export const useSetActiveTab = () => useTextFlowStore((state) => state.setActiveTab);
export const useToggleOptions = () => useTextFlowStore((state) => state.toggleOptions);
export const useRecentTexts = () => useTextFlowStore((state) => state.recentTexts);
export const useStatistics = () => useTextFlowStore((state) => state.statistics);

// Initialize store with saved preferences
if (typeof window !== 'undefined') {
  useTextFlowStore.getState().loadPreferences();
  useTextFlowStore.getState().loadRecentTexts();
}