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
    <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200/50 p-6 shadow-lg" role="group" aria-labelledby="format-controls-heading">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 animate-slideIn">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-purple-600 animate-float" />
          <h3 id="format-controls-heading" className="font-heading mobile-heading bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Format Options</h3>
        </div>
        
        <div className="flex items-center mobile-gap" role="toolbar" aria-label="Format control actions">
          <button
            onClick={handleReset}
            className="flex items-center mobile-gap mobile-button text-gray-600 hover:text-white bg-gray-100 hover:bg-gradient-to-r hover:from-gray-500 hover:to-gray-600 rounded-xl transition-all duration-300 transform hover:scale-105 border border-gray-200 hover:border-transparent touch-button mobile-no-zoom"
            title="Reset to defaults"
            aria-label="Reset all format options to default values"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="mobile-text">Reset</span>
          </button>
          
          <button
            onClick={handleSave}
            className="flex items-center mobile-gap mobile-button text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 touch-button mobile-no-zoom"
            title="Save current settings"
            aria-label="Save current format settings"
          >
            <Save className="w-3 h-3" />
            <span className="mobile-text">Save</span>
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
      <div className="space-y-6">
        <h4 className="text-sm font-medium text-gray-700 border-b border-gray-200 pb-1">
          Text Processing
        </h4>
        
        {/* Paragraph Spacing Toggle */}
        <div className="flex items-center justify-between mobile-card bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100/50 animate-slideIn" role="group" aria-labelledby="paragraph-spacing-label">
          <div>
            <label id="paragraph-spacing-label" className="font-subheading mobile-text text-gray-900">Paragraph Spacing</label>
            <p className="font-caption mobile-text text-gray-600 mt-1" id="paragraph-spacing-desc">Choose between single or double line spacing</p>
          </div>
          <button
            onClick={() => handleOptionChange('paragraphSpacing', options.paragraphSpacing === 'single' ? 'double' : 'single')}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 transform hover:scale-105 touch-target mobile-no-zoom ${
              options.paragraphSpacing === 'double' 
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/25' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            role="switch"
            aria-checked={options.paragraphSpacing === 'double'}
            aria-labelledby="paragraph-spacing-label"
            aria-describedby="paragraph-spacing-desc"
            title={options.paragraphSpacing === 'double' ? 'Switch to single spacing' : 'Switch to double spacing'}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-all duration-300 shadow-md ${
                options.paragraphSpacing === 'double' ? 'translate-x-6' : 'translate-x-1'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Capitalize Sentences Toggle */}
        <div className="flex items-center justify-between mobile-card bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100/50 animate-slideIn" role="group" aria-labelledby="capitalize-sentences-label">
          <div>
            <label id="capitalize-sentences-label" className="font-subheading mobile-text text-gray-900">Capitalize Sentences</label>
            <p className="font-caption mobile-text text-gray-600 mt-1" id="capitalize-sentences-desc">Automatically capitalize the first letter of sentences</p>
          </div>
          <button
            onClick={() => handleOptionChange('capitalizeSentences', !options.capitalizeSentences)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 transform hover:scale-105 touch-target mobile-no-zoom ${
              options.capitalizeSentences 
                ? 'bg-gradient-to-r from-green-500 to-blue-500 shadow-lg shadow-green-500/25' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            role="switch"
            aria-checked={options.capitalizeSentences}
            aria-labelledby="capitalize-sentences-label"
            aria-describedby="capitalize-sentences-desc"
            title={options.capitalizeSentences ? 'Disable sentence capitalization' : 'Enable sentence capitalization'}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-all duration-300 shadow-md ${
                options.capitalizeSentences ? 'translate-x-6' : 'translate-x-1'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Clean Punctuation Toggle */}
        <div className="flex items-center justify-between mobile-card bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100/50 animate-slideIn" role="group" aria-labelledby="clean-punctuation-label">
          <div>
            <label id="clean-punctuation-label" className="font-subheading mobile-text text-gray-900">Clean Punctuation</label>
            <p className="font-caption mobile-text text-gray-600 mt-1" id="clean-punctuation-desc">Clean up and normalize punctuation marks</p>
          </div>
          <button
            onClick={() => handleOptionChange('cleanPunctuation', !options.cleanPunctuation)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 transform hover:scale-105 touch-target mobile-no-zoom ${
              options.cleanPunctuation 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/25' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            role="switch"
            aria-checked={options.cleanPunctuation}
            aria-labelledby="clean-punctuation-label"
            aria-describedby="clean-punctuation-desc"
            title={options.cleanPunctuation ? 'Disable punctuation cleaning' : 'Enable punctuation cleaning'}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-all duration-300 shadow-md ${
                options.cleanPunctuation ? 'translate-x-6' : 'translate-x-1'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
        
        {/* All toggle options are now handled above */}
      </div>

      {/* Slider Options */}
      <div className="space-y-4 mb-6">
        <h4 className="text-sm font-medium text-gray-700 border-b border-gray-200 pb-1">
          Advanced Settings
        </h4>
        
        {/* Minimum Sentence Length Slider */}
        <div className="space-y-3 mobile-card bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-100/50 animate-slideIn" role="group" aria-labelledby="min-sentence-length-label">
          <div className="flex items-center justify-between">
            <label id="min-sentence-length-label" className="font-subheading mobile-text text-gray-900">Min Sentence Length</label>
            <span className="font-subheading mobile-text bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent" role="status" aria-live="polite" aria-label={`Current minimum: ${options.minSentenceLength} characters`}>{options.minSentenceLength} chars</span>
          </div>
          <input
            type="range"
            min="5"
            max="50"
            step="1"
            value={options.minSentenceLength}
            onChange={(e) => handleOptionChange('minSentenceLength', parseInt(e.target.value))}
            className="w-full h-3 bg-gradient-to-r from-orange-200 to-red-200 rounded-lg appearance-none cursor-pointer slider hover:shadow-lg transition-shadow duration-300 touch-slider mobile-no-zoom"
            style={{
              background: `linear-gradient(to right, #f97316 0%, #f97316 ${((options.minSentenceLength - 5) / 45) * 100}%, #e5e7eb ${((options.minSentenceLength - 5) / 45) * 100}%, #e5e7eb 100%)`
            }}
            aria-labelledby="min-sentence-length-label"
            aria-describedby="min-sentence-length-help"
            aria-valuemin={5}
            aria-valuemax={50}
            aria-valuenow={options.minSentenceLength}
            aria-valuetext={`Minimum ${options.minSentenceLength} characters`}
          />
          <div className="flex justify-between font-caption mobile-text text-gray-500" id="min-sentence-length-help">
            <span>5</span>
            <span>50</span>
          </div>
        </div>
      </div>

      {/* Current Settings Status */}
      <div className="pt-6 border-t border-gray-200/50" role="status" aria-labelledby="current-settings-heading">
        <h4 id="current-settings-heading" className="flex items-center gap-2 font-subheading bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent mb-4 animate-slideIn">
          <Settings className="w-4 h-4 text-gray-600 animate-float" />
          Current Settings
        </h4>
        
        <div className="grid grid-cols-1 mobile-gap" aria-live="polite">
          <div className="flex justify-between items-center mobile-card bg-white/60 rounded-xl border border-gray-100 animate-slideIn">
            <span className="text-gray-700 font-caption mobile-text">Spacing:</span>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200 mobile-text" aria-label={`Paragraph spacing: ${options.paragraphSpacing === 'double' ? 'Double' : 'Single'}`}>
              {options.paragraphSpacing === 'double' ? 'Double' : 'Single'}
            </span>
          </div>
          
          <div className="flex justify-between items-center mobile-card bg-white/60 rounded-xl border border-gray-100 animate-slideIn">
            <span className="text-gray-700 font-medium mobile-text">Capitalize:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold mobile-text ${
              options.capitalizeSentences 
                ? 'bg-green-100 text-green-700 border border-green-200' 
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }`} aria-label={options.capitalizeSentences ? 'Sentence capitalization enabled' : 'Sentence capitalization disabled'}>
              {options.capitalizeSentences ? 'ON' : 'OFF'}
            </span>
          </div>
          
          <div className="flex justify-between items-center mobile-card bg-white/60 rounded-xl border border-gray-100 animate-slideIn">
            <span className="text-gray-700 font-medium mobile-text">Clean Punctuation:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold mobile-text ${
              options.cleanPunctuation 
                ? 'bg-green-100 text-green-700 border border-green-200' 
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }`} aria-label={options.cleanPunctuation ? 'Punctuation cleaning enabled' : 'Punctuation cleaning disabled'}>
              {options.cleanPunctuation ? 'ON' : 'OFF'}
            </span>
          </div>
          
          <div className="flex justify-between items-center mobile-card bg-white/60 rounded-xl border border-gray-100 animate-slideIn">
            <span className="text-gray-700 font-medium mobile-text">Min Sentence:</span>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200 mobile-text" aria-label={`Minimum sentence length: ${options.minSentenceLength} characters`}>
              {options.minSentenceLength} chars
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormatControls;