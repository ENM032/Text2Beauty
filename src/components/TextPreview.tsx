// TextFlow - Text Preview Component
// Displays formatted text with statistics, copy, and download functionality

import React, { useState } from 'react';
import { Eye, Copy, Download, CheckCircle, AlertCircle, BarChart3 } from 'lucide-react';
import { useFormattedText, useIsProcessing, useProcessingError, useStatistics, useCopyToClipboard, useDownloadAsFile } from '../hooks/useTextFlowStore';

interface TextPreviewProps {
  className?: string;
}

export const TextPreview: React.FC<TextPreviewProps> = ({ className = '' }) => {
  const formattedText = useFormattedText();
  const isProcessing = useIsProcessing();
  const processingError = useProcessingError();
  const statistics = useStatistics();
  const copyToClipboard = useCopyToClipboard();
  const downloadAsFile = useDownloadAsFile();
  
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copying' | 'success' | 'error'>('idle');
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'success'>('idle');

  const handleCopy = async () => {
    if (!formattedText || copyStatus === 'copying') return;
    
    setCopyStatus('copying');
    
    try {
      const success = await copyToClipboard();
      setCopyStatus(success ? 'success' : 'error');
      
      // Reset status after 2 seconds
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (error) {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const handleDownload = () => {
    if (!formattedText || downloadStatus === 'downloading') return;
    
    setDownloadStatus('downloading');
    
    try {
      downloadAsFile();
      setDownloadStatus('success');
      
      // Reset status after 2 seconds
      setTimeout(() => setDownloadStatus('idle'), 2000);
    } catch (error) {
      console.error('Download failed:', error);
      setDownloadStatus('idle');
    }
  };

  const getCopyButtonContent = () => {
    switch (copyStatus) {
      case 'copying':
        return (
          <>
            <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
            Copying...
          </>
        );
      case 'success':
        return (
          <>
            <CheckCircle className="w-4 h-4" />
            Copied!
          </>
        );
      case 'error':
        return (
          <>
            <AlertCircle className="w-4 h-4" />
            Failed
          </>
        );
      default:
        return (
          <>
            <Copy className="w-4 h-4" />
            Copy
          </>
        );
    }
  };

  const getDownloadButtonContent = () => {
    switch (downloadStatus) {
      case 'downloading':
        return (
          <>
            <div className="w-4 h-4 border-2 border-green-300 border-t-green-600 rounded-full animate-spin" />
            Downloading...
          </>
        );
      case 'success':
        return (
          <>
            <CheckCircle className="w-4 h-4" />
            Downloaded!
          </>
        );
      default:
        return (
          <>
            <Download className="w-4 h-4" />
            Download
          </>
        );
    }
  };

  return (
    <div className={`flex flex-col h-full ${className}`} role="region" aria-labelledby="preview-heading">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 animate-slideIn">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-green-600 animate-float" />
          <h2 id="preview-heading" className="font-heading mobile-heading bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Preview</h2>
          
          {/* Processing indicator */}
          {isProcessing && (
            <div className="flex items-center gap-1 mobile-text text-blue-600">
              <div className="w-3 h-3 border border-blue-300 border-t-blue-600 rounded-full animate-spin" />
              Processing...
            </div>
          )}
        </div>
        
        {/* Action buttons */}
        {formattedText && !isProcessing && (
          <div className="flex items-center mobile-gap" role="toolbar" aria-label="Preview actions">
            <button
              onClick={handleCopy}
              disabled={copyStatus === 'copying'}
              className={`
                flex items-center mobile-gap mobile-button font-medium rounded-xl
                transition-all duration-300 transform hover:scale-105 button-bounce ripple-effect touch-button mobile-no-zoom
                ${copyStatus === 'success'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                  : copyStatus === 'error'
                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg shadow-red-500/25'
                    : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 interactive-scale'
                }
                disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
              `}
              title="Copy formatted text to clipboard"
              aria-label="Copy formatted text to clipboard"
            >
              {copyStatus === 'copying' ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" aria-hidden="true" />
                  <span className="mobile-text">Copying...</span>
                </>
              ) : copyStatus === 'success' ? (
                <>
                  <CheckCircle className="w-4 h-4 animate-gentle-glow" aria-hidden="true" />
                  <span className="mobile-text">Copied!</span>
                </>
              ) : copyStatus === 'error' ? (
                <>
                  <AlertCircle className="w-4 h-4 animate-wiggle" aria-hidden="true" />
                  <span className="mobile-text">Failed</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 animate-float" aria-hidden="true" />
                  <span className="mobile-text">Copy</span>
                </>
              )}
            </button>
            
            <button
              onClick={handleDownload}
              disabled={downloadStatus === 'downloading'}
              className={`
                flex items-center mobile-gap mobile-button font-medium rounded-xl
                transition-all duration-300 transform hover:scale-105 button-bounce ripple-effect touch-button mobile-no-zoom
                ${downloadStatus === 'success'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 interactive-scale'
                }
                disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none
              `}
              title="Download formatted text as file"
              aria-label="Download formatted text as file"
            >
              {downloadStatus === 'downloading' ? (
                <>
                  <div className="w-4 h-4 border-2 border-green-300 border-t-green-600 rounded-full animate-spin" aria-hidden="true" />
                  <span className="mobile-text">Downloading...</span>
                </>
              ) : downloadStatus === 'success' ? (
                <>
                  <CheckCircle className="w-4 h-4 animate-gentle-glow" aria-hidden="true" />
                  <span className="mobile-text">Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 animate-float" aria-hidden="true" />
                  <span className="mobile-text">Download</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Statistics */}
      {formattedText && (
        <div className="mb-6 p-4 mobile-card bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200/50 rounded-2xl animate-slideIn" role="region" aria-label="Text statistics">
          <div className="flex items-center mobile-gap mb-2">
            <BarChart3 className="w-4 h-4 text-gray-600" aria-hidden="true" />
            <span className="mobile-text font-medium text-gray-700">Statistics</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mobile-gap">
            <div className="text-center group hover:scale-105 transition-transform duration-200 cursor-pointer touch-target">
              <div className="font-display mobile-heading bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-float" aria-label={`${statistics.paragraphCount} paragraphs`}>{statistics.paragraphCount}</div>
              <div className="font-caption mobile-text text-gray-600">Paragraphs</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-200 cursor-pointer touch-target">
              <div className="font-display mobile-heading bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent animate-float animate-stagger-1" aria-label={`${statistics.sentenceCount} sentences`}>{statistics.sentenceCount}</div>
              <div className="font-caption mobile-text text-gray-600">Sentences</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-200 cursor-pointer touch-target">
              <div className="font-display mobile-heading bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-float animate-stagger-2" aria-label={`${statistics.wordCount} words`}>{statistics.wordCount}</div>
              <div className="font-caption mobile-text text-gray-600">Words</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-200 cursor-pointer touch-target">
              <div className="font-display mobile-heading bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent animate-float animate-stagger-3" aria-label={`${statistics.processingTime} milliseconds processing time`}>{statistics.processingTime}ms</div>
              <div className="font-caption mobile-text text-gray-600">Processing</div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Content */}
      <div className="flex-1 relative group">
        {processingError ? (
          <div className="h-full flex items-center justify-center" role="alert">
            <div className="text-center mobile-card">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" aria-hidden="true" />
              <h3 className="mobile-heading font-medium text-gray-900 mb-2">Processing Error</h3>
              <p className="mobile-text text-red-600">{processingError}</p>
            </div>
          </div>
        ) : formattedText ? (
          <div 
            className="flex-1 mobile-card border-2 border-gray-200 rounded-2xl bg-white/80 hover:bg-white/90 overflow-auto transition-all duration-300 backdrop-blur-sm hover:border-gray-300 mobile-scroll min-h-0"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
            role="region"
            aria-label="Formatted text output"
          >
            <div 
              className="p-6 prose prose-sm max-w-none leading-relaxed text-gray-800 tracking-wide animate-fadeIn mobile-text"
              style={{ whiteSpace: 'pre-wrap' }}
              aria-live="polite"
            >
              {formattedText}
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl" role="status">
            <div className="text-center mobile-card animate-fadeIn">
              <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-float" aria-hidden="true" />
              <h3 className="font-subheading mobile-text text-gray-600 mb-2 text-balance">Preview Area</h3>
              <p className="font-caption mobile-text text-gray-400 mt-2 text-pretty">
                Your formatted text will appear here as you type
              </p>
            </div>
          </div>
        )}
        
        {/* Loading overlay */}
        {isProcessing && formattedText && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl animate-fadeIn" role="status" aria-live="polite">
            <div className="flex flex-col items-center gap-4 text-blue-600">
              <div className="relative">
                <div className="w-8 h-8 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" aria-hidden="true" />
                <div className="absolute inset-0 w-8 h-8 border-2 border-blue-400 border-r-blue-600 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}} aria-hidden="true" />
              </div>
              <span className="font-body animate-pulse">Processing...</span>
              <div className="flex gap-1" aria-hidden="true">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce animate-stagger-1"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce animate-stagger-2"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce animate-stagger-3"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextPreview;