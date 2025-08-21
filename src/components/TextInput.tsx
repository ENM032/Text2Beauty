// TextFlow - Text Input Component
// Handles the input text area with character count, validation, and accessibility

import React, { useRef, useEffect } from 'react';
import { AlertCircle, FileText, Trash2 } from 'lucide-react';
import { useInputText, useIsProcessing, useProcessingError, useProcessingOptions, useSetInputText, useClearText } from '../hooks/useTextFlowStore';
import { validateInput } from '../utils/textProcessor';

interface TextInputProps {
  className?: string;
  placeholder?: string;
}

export const TextInput: React.FC<TextInputProps> = ({ 
  className = '',
  placeholder = 'Paste your text here to beautify it...'
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputText = useInputText();
  const isProcessing = useIsProcessing();
  const processingError = useProcessingError();
  const setInputText = useSetInputText();
  const clearText = useClearText();
  
  const validation = validateInput(inputText);
  const characterCount = inputText.length;
  const maxCharacters = 10000;
  const isNearLimit = characterCount > maxCharacters * 0.8;
  const isOverLimit = characterCount > maxCharacters;

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 400)}px`;
    }
  }, [inputText]);

  // Focus textarea on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    
    // Prevent input if over character limit
    if (newText.length <= maxCharacters) {
      setInputText(newText);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z, Delete, Backspace
    if (e.ctrlKey || e.metaKey || ['Delete', 'Backspace', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
      return;
    }
    
    // Prevent typing if at character limit
    if (characterCount >= maxCharacters && e.key.length === 1) {
      e.preventDefault();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = e.clipboardData.getData('text');
    const currentText = inputText;
    const selectionStart = textareaRef.current?.selectionStart || 0;
    const selectionEnd = textareaRef.current?.selectionEnd || 0;
    
    // Calculate the resulting text after paste
    const beforeSelection = currentText.slice(0, selectionStart);
    const afterSelection = currentText.slice(selectionEnd);
    const resultingText = beforeSelection + pastedText + afterSelection;
    
    // Prevent paste if it would exceed character limit
    if (resultingText.length > maxCharacters) {
      e.preventDefault();
      
      // Calculate how much we can paste
      const availableSpace = maxCharacters - (beforeSelection.length + afterSelection.length);
      if (availableSpace > 0) {
        const truncatedPaste = pastedText.slice(0, availableSpace);
        const newText = beforeSelection + truncatedPaste + afterSelection;
        setInputText(newText);
      }
    }
  };

  const handleClear = () => {
    clearText();
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className={`flex flex-col h-full ${className}`} role="region" aria-labelledby="input-heading">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 animate-slideIn">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600 animate-float" />
          <h2 id="input-heading" className="font-heading mobile-heading bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Input Text</h2>
        </div>
        
        {inputText && (
          <button
            onClick={handleClear}
            className="flex items-center mobile-gap px-3 py-1.5 mobile-text text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors button-bounce ripple-effect touch-target mobile-no-zoom"
            aria-label="Clear all text"
            title="Clear text"
          >
            <Trash2 className="w-4 h-4 animate-wiggle" aria-hidden="true" />
            Clear
          </button>
        )}
      </div>

      {/* Text Area */}
      <div className="flex-1 relative group">
        <label htmlFor="text-input" className="sr-only">Enter your text to format</label>
        <textarea
          id="text-input"
          ref={textareaRef}
          value={inputText}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={placeholder}
          className={`
            w-full h-full min-h-[200px] mobile-card border-2 rounded-2xl resize-none
            font-body mobile-text leading-relaxed touch-input mobile-no-zoom
            focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500
            backdrop-blur-sm bg-white/80 hover:bg-white/90
            placeholder:text-gray-400 placeholder:italic input-glow mobile-scroll
            transition-all duration-300
            ${isOverLimit 
              ? 'border-red-400 bg-red-50/80 focus:ring-red-500/20 focus:border-red-500 animate-shake' 
              : isNearLimit 
                ? 'border-yellow-400 bg-yellow-50/80 focus:ring-yellow-500/20 focus:border-yellow-500 animate-pulse' 
                : 'border-gray-200 hover:border-gray-300 focus:border-blue-500'
            }
            ${processingError ? 'border-red-400 bg-red-50/80 animate-shake' : ''}
          `}
          aria-label="Input text to beautify"
          aria-describedby="character-count validation-message text-input-help"
          spellCheck={false}
        />
        
        {/* Character count overlay */}
        <div 
          id="character-count"
          className={`
            absolute bottom-4 right-4 px-3 py-2 rounded-xl font-caption mobile-text transition-all duration-300
            ${isOverLimit 
              ? 'bg-red-100 text-red-700 border border-red-200 animate-gentle-glow' 
              : isNearLimit 
                ? 'bg-yellow-100 text-yellow-700 border border-yellow-200 animate-pulse'
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }
          `}
          role="status"
          aria-live="polite"
          aria-label={`Character count: ${characterCount} of ${maxCharacters}`}
        >
          <span className="tabular-nums">{characterCount.toLocaleString()}</span>
          <span className="text-gray-400 mx-1">/</span>
          <span className="text-gray-400">{maxCharacters.toLocaleString()}</span>
        </div>
      </div>

      {/* Validation Messages */}
      {(processingError || !validation.isValid) && (
        <div 
          id="validation-message"
          className="mt-3 mobile-card bg-red-50 border border-red-200 rounded-xl animate-slideIn"
          role="alert"
        >
          <div className="flex items-start mobile-gap">
            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0 animate-pulse" />
            <div className="font-body mobile-text text-red-700">
              {processingError || validation.error}
            </div>
          </div>
        </div>
      )}

      {/* Input Tips */}
      {!inputText && (
        <div className="mt-3 mobile-card bg-blue-50 border border-blue-200 rounded-lg">
          <div className="mobile-text text-blue-700">
            <strong>Tips:</strong>
            <ul className="mt-1 ml-4 list-disc space-y-1">
              <li>Paste unformatted text to automatically detect paragraphs</li>
              <li>Maximum {maxCharacters.toLocaleString()} characters supported</li>
              <li>Processing happens in real-time as you type</li>
            </ul>
          </div>
        </div>
      )}
      
      {/* Hidden help text for screen readers */}
      <div id="text-input-help" className="sr-only">
        Enter or paste your text in this area. The text will be automatically formatted when you use the preview panel. Use the clear button to remove all text.
      </div>
    </div>
  );
};

export default TextInput;