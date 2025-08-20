// TextFlow - Format Controls Component
// Provides toggle controls for text formatting options

import React from 'react';
import { Settings, RotateCcw, Save } from 'lucide-react';
import { useProcessingOptions, useTextFlowStore } from '../hooks/useTextFlowStore';
import { TextProcessingOptions, DEFAULT_OPTIONS } from '../utils/textProcessor';

interface FormatControlsProps {
  className?: string;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const FormatControls: React.FC<FormatControlsProps> = ({ 
  className = '',
  isCollapsed = false,
  onToggleCollapse
}) => {
  const options = useProcessingOptions();
  const { setOptions, saveCurrentOptions } = useTextFlowStore();

  const handleOptionChange = (key: keyof typeof options, value: boolean | number | string) => {
    setOptions({ [key]: value });
  };

  const handleReset = () => {
    setOptions(DEFAULT_OPTIONS);
  };

  const handleSave = () => {
    saveCurrentOptions();
  };

  // All toggle options are now handled directly in the JSX below

  if (isCollapsed) {
    return (
      <div className={`${className}`}>
        <button
          onClick={onToggleCollapse}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          title="Show formatting options"
        >
          <Settings className="w-4 h-4" />
          Options
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-xl p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Format Options</h3>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
            title="Reset to defaults"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
          
          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-2 py-1 text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
            title="Save as default"
          >
            <Save className="w-3 h-3" />
            Save
          </button>
          
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="p-1 text-gray-400 hover:text-gray-600 rounded transition-colors"
              title="Hide options"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Toggle Options */}
      <div className="space-y-4 mb-6">
        <h4 className="text-sm font-medium text-gray-700 border-b border-gray-200 pb-1">
          Text Processing
        </h4>
        
        {/* Paragraph Spacing Toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-700">Paragraph Spacing</label>
            <p className="text-xs text-gray-500">Choose between single or double line spacing</p>
          </div>
          <button
            onClick={() => handleOptionChange('paragraphSpacing', options.paragraphSpacing === 'single' ? 'double' : 'single')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              options.paragraphSpacing === 'double' ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                options.paragraphSpacing === 'double' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Capitalize Sentences Toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-700">Capitalize Sentences</label>
            <p className="text-xs text-gray-500">Automatically capitalize the first letter of sentences</p>
          </div>
          <button
            onClick={() => handleOptionChange('capitalizeSentences', !options.capitalizeSentences)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              options.capitalizeSentences ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                options.capitalizeSentences ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Clean Punctuation Toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <label className="text-sm font-medium text-gray-700">Clean Punctuation</label>
            <p className="text-xs text-gray-500">Clean up and normalize punctuation marks</p>
          </div>
          <button
            onClick={() => handleOptionChange('cleanPunctuation', !options.cleanPunctuation)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              options.cleanPunctuation ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                options.cleanPunctuation ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        
        {/* All toggle options are now handled above */}
      </div>

      {/* Slider Options */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700 border-b border-gray-200 pb-1">
          Advanced Settings
        </h4>
        
        {/* Minimum Sentence Length Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Min Sentence Length</label>
            <span className="font-mono">{options.minSentenceLength} chars</span>
          </div>
          <input
            type="range"
            min="5"
            max="50"
            step="1"
            value={options.minSentenceLength}
            onChange={(e) => handleOptionChange('minSentenceLength', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
      </div>

      {/* Current Settings Status */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
          <Settings className="w-4 h-4" />
          Current Settings
        </h4>
        
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-700">Spacing:</span>
            <span className="text-blue-600 font-medium">
              {options.paragraphSpacing === 'double' ? 'Double' : 'Single'}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-blue-700">Capitalize:</span>
            <span className={options.capitalizeSentences ? 'text-green-600' : 'text-red-600'}>
              {options.capitalizeSentences ? 'ON' : 'OFF'}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-blue-700">Clean Punctuation:</span>
            <span className={options.cleanPunctuation ? 'text-green-600' : 'text-red-600'}>
              {options.cleanPunctuation ? 'ON' : 'OFF'}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-blue-700">Min Sentence:</span>
            <span className="font-mono">{options.minSentenceLength} chars</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormatControls;