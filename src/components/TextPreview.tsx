// TextFlow - Text Preview Component
// Displays formatted text with statistics, copy, and download functionality

import React, { useState } from 'react';
import { Eye, Copy, Download, CheckCircle, AlertCircle, BarChart3 } from 'lucide-react';
import { useFormattedText, useProcessingStatus, useStatistics, useTextFlowStore } from '../hooks/useTextFlowStore';

interface TextPreviewProps {
  className?: string;
}

export const TextPreview: React.FC<TextPreviewProps> = ({ className = '' }) => {
  const formattedText = useFormattedText();
  const isProcessing = useProcessingStatus();
  const statistics = useStatistics();
  const { copyToClipboard, downloadAsFile } = useTextFlowStore();
  const { processingError } = useTextFlowStore();
  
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
    <div className={`flex flex-col h-full ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
          
          {/* Processing indicator */}
          {isProcessing && (
            <div className="flex items-center gap-1 text-sm text-blue-600">
              <div className="w-3 h-3 border border-blue-300 border-t-blue-600 rounded-full animate-spin" />
              Processing...
            </div>
          )}
        </div>
        
        {/* Action buttons */}
        {formattedText && !isProcessing && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              disabled={copyStatus === 'copying'}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg
                transition-all duration-200
                ${copyStatus === 'success'
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : copyStatus === 'error'
                    ? 'bg-red-100 text-red-700 border border-red-200'
                    : 'bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              title="Copy formatted text to clipboard"
            >
              {getCopyButtonContent()}
            </button>
            
            <button
              onClick={handleDownload}
              disabled={downloadStatus === 'downloading'}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg
                transition-all duration-200
                ${downloadStatus === 'success'
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : 'bg-green-100 text-green-700 border border-green-200 hover:bg-green-200'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              title="Download formatted text as file"
            >
              {getDownloadButtonContent()}
            </button>
          </div>
        )}
      </div>

      {/* Statistics */}
      {formattedText && (
        <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Statistics</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="text-center">
              <div className="font-semibold text-blue-600">{statistics.paragraphCount}</div>
              <div className="text-gray-600">Paragraphs</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-green-600">{statistics.sentenceCount}</div>
              <div className="text-gray-600">Sentences</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-purple-600">{statistics.wordCount}</div>
              <div className="text-gray-600">Words</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-orange-600">{statistics.processingTime}ms</div>
              <div className="text-gray-600">Processing</div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Content */}
      <div className="flex-1 relative">
        {processingError ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center p-6">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Processing Error</h3>
              <p className="text-sm text-red-600">{processingError}</p>
            </div>
          </div>
        ) : formattedText ? (
          <div 
            className="h-full p-4 border-2 border-gray-300 rounded-xl bg-white overflow-auto"
            style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          >
            <div 
              className="prose prose-sm max-w-none leading-relaxed text-gray-800"
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {formattedText}
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl">
            <div className="text-center p-6">
              <Eye className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-500 mb-2">Preview Area</h3>
              <p className="text-sm text-gray-400">
                Your formatted text will appear here as you type
              </p>
            </div>
          </div>
        )}
        
        {/* Loading overlay */}
        {isProcessing && formattedText && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-xl">
            <div className="flex items-center gap-2 text-blue-600">
              <div className="w-5 h-5 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
              <span className="text-sm font-medium">Processing...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextPreview;