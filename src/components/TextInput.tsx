// TextFlow - Text Input Component
// Handles the input text area with character count, validation, and accessibility

import React, { useRef, useEffect } from 'react';
import { AlertCircle, FileText, Trash2 } from 'lucide-react';
import { useProcessingOptions, useTextFlowStore, useInputText, useProcessingStatus } from '../hooks/useTextFlowStore';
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
  const isProcessing = useProcessingStatus();
  const { setInputText, clearText, processingError } = useTextFlowStore();
  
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
    <div className={`flex flex-col h-full ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Input Text</h2>
        </div>
        
        {inputText && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Clear text"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>

      {/* Text Area */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={inputText}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          placeholder={placeholder}
          className={`
            w-full h-full min-h-[200px] p-4 border-2 rounded-xl resize-none
            font-mono text-sm leading-relaxed
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            transition-colors duration-200
            ${isOverLimit 
              ? 'border-red-300 bg-red-50 text-red-900' 
              : isNearLimit 
                ? 'border-yellow-300 bg-yellow-50' 
                : 'border-gray-300 bg-white hover:border-gray-400'
            }
            ${processingError ? 'border-red-300 bg-red-50' : ''}
          `}
          aria-label="Input text to beautify"
          aria-describedby="character-count validation-message"
          spellCheck={false}
        />
        
        {/* Character count overlay */}
        <div 
          id="character-count"
          className={`
            absolute bottom-3 right-3 px-2 py-1 rounded text-xs font-medium
            ${isOverLimit 
              ? 'bg-red-100 text-red-700 border border-red-200' 
              : isNearLimit 
                ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }
          `}
        >
          {characterCount.toLocaleString()} / {maxCharacters.toLocaleString()}
        </div>
      </div>

      {/* Validation Messages */}
      {(processingError || !validation.isValid) && (
        <div 
          id="validation-message"
          className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg"
          role="alert"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-red-700">
              {processingError || validation.error}
            </div>
          </div>
        </div>
      )}

      {/* Input Tips */}
      {!inputText && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="text-sm text-blue-700">
            <strong>Tips:</strong>
            <ul className="mt-1 ml-4 list-disc space-y-1">
              <li>Paste unformatted text to automatically detect paragraphs</li>
              <li>Maximum {maxCharacters.toLocaleString()} characters supported</li>
              <li>Processing happens in real-time as you type</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextInput;