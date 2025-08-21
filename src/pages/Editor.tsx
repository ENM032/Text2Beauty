// TextFlow - Main Editor Page
// Combines input, preview, and controls in a responsive split-screen layout

import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Settings } from 'lucide-react';
import { useActiveTab, useShowOptions, useSetActiveTab, useToggleOptions, useTextFlowStore } from '../hooks/useTextFlowStore';
import TextInput from '../components/TextInput';
import TextPreview from '../components/TextPreview';
import FormatControls from '../components/FormatControls';

const Editor: React.FC = () => {
  const activeTab = useActiveTab();
  const showOptions = useShowOptions();
  const setActiveTab = useSetActiveTab();
  const toggleOptions = useToggleOptions();
  const [showControls, setShowControls] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mobile tab navigation
  const MobileTabBar = () => (
    <div className="flex bg-gray-100 rounded-lg p-1 mb-4" role="tablist" aria-label="Editor sections">
      <button
        onClick={() => setActiveTab('input')}
        className={`
          flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all
          ${activeTab === 'input'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
          }
        `}
        role="tab"
        aria-selected={activeTab === 'input'}
        aria-controls="input-panel"
        id="input-tab"
        tabIndex={activeTab === 'input' ? 0 : -1}
      >
        <Smartphone className="w-4 h-4" aria-hidden="true" />
        Input
      </button>
      
      <button
        onClick={() => setActiveTab('preview')}
        className={`
          flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all
          ${activeTab === 'preview'
            ? 'bg-white text-green-600 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
          }
        `}
        role="tab"
        aria-selected={activeTab === 'preview'}
        aria-controls="preview-panel"
        id="preview-tab"
        tabIndex={activeTab === 'preview' ? 0 : -1}
      >
        <Monitor className="w-4 h-4" aria-hidden="true" />
        Preview
      </button>
    </div>
  );

  // Desktop layout
  const DesktopLayout = () => (
    <div className="flex gap-6 h-full min-h-0">
      {/* Left Panel - Input */}
      <section className="flex-1 min-w-0 flex flex-col" aria-labelledby="input-section-heading">
        <h2 id="input-section-heading" className="sr-only">Text Input Section</h2>
        <TextInput />
      </section>
      
      {/* Right Panel - Preview */}
      <section className="flex-1 min-w-0 flex flex-col" aria-labelledby="preview-section-heading">
        <h2 id="preview-section-heading" className="sr-only">Text Preview Section</h2>
        <TextPreview />
      </section>
    </div>
  );

  // Mobile layout
  const MobileLayout = () => (
    <div className="flex flex-col h-full">
      <MobileTabBar />
      
      <div className="flex-1 min-h-0">
        {activeTab === 'input' ? (
          <div role="tabpanel" id="input-panel" aria-labelledby="input-tab" className="h-full">
            <TextInput />
          </div>
        ) : (
          <div role="tabpanel" id="preview-panel" aria-labelledby="preview-tab" className="h-full">
            <TextPreview />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col animate-fadeIn mobile-safe-area" role="application" aria-label="TextFlow - Text Formatting Application">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-lg border-b border-white/30 sticky top-0 z-10 shadow-lg shadow-blue-500/5" role="banner">
        <div className="max-w-7xl mx-auto mobile-padding sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2">
            {/* Logo */}
            <div className="flex items-center mobile-gap animate-slideIn">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center shadow-xl shadow-blue-500/25 animate-float touch-target" aria-hidden="true">
                <span className="text-white font-bold text-base">TF</span>
              </div>
              <div className="ml-1">
                <h1 className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">TextFlow</h1>
                <p className="font-caption text-gray-500 hidden sm:block text-sm leading-tight">Beautiful text formatting made simple</p>
              </div>
            </div>
            
            {/* Controls Toggle */}
            <nav className="flex items-center gap-3" aria-label="Application controls">
              {/* Desktop view indicator */}
              {!isMobile && (
                <div className="hidden lg:flex items-center gap-1 text-xs text-gray-500" aria-label="Current view mode">
                  <Monitor className="w-3 h-3" aria-hidden="true" />
                  <span>Desktop View</span>
                </div>
              )}
              
              {/* Mobile view indicator */}
              {isMobile && (
                <div className="flex items-center gap-1 text-xs text-gray-500" aria-label="Current view mode">
                  <Smartphone className="w-3 h-3" aria-hidden="true" />
                  <span>Mobile View</span>
                </div>
              )}
              
              <button
                onClick={() => setShowControls(!showControls)}
                className={`
                  touch-button flex items-center mobile-gap mobile-button rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 mobile-no-zoom
                  ${showControls
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-white/70 text-gray-700 border border-gray-200/50 hover:bg-white/90 hover:shadow-md backdrop-blur-sm'
                  }
                `}
                aria-label={showControls ? 'Hide format options' : 'Show format options'}
                aria-expanded={showControls}
                aria-controls="format-controls-panel"
              >
                <Settings className={`w-4 h-4 ${showControls ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span className="font-caption hidden sm:inline">Options</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto mobile-padding sm:px-6 lg:px-8 py-8" role="main">
        <div className="flex flex-col lg:flex-row gap-8 min-h-0">
          {/* Editor Area */}
          <div className="flex-1 min-w-0 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl shadow-blue-500/5 p-6 flex flex-col" role="region" aria-label="Text editor workspace">
            {isMobile ? <MobileLayout /> : <DesktopLayout />}
          </div>
          
          {/* Format Controls Sidebar */}
          {showControls && (
            <div 
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center mobile-padding animate-fadeIn mobile-no-zoom lg:relative lg:inset-auto lg:bg-transparent lg:backdrop-blur-none lg:z-auto lg:flex lg:p-0 lg:w-80 lg:flex-shrink-0"
              role="dialog"
              aria-modal="true"
              aria-labelledby="format-controls-title"
              onClick={(e) => e.target === e.currentTarget && setShowControls(false)}
            >
              <div 
                className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto border border-white/30 animate-mobile-fade-in mobile-scroll lg:bg-white/90 lg:backdrop-blur-sm lg:rounded-xl lg:shadow-xl lg:shadow-purple-500/10 lg:max-w-none lg:max-h-none lg:border-white/40 lg:animate-none"
                id="format-controls-panel"
              >
                <div className="mobile-card border-b border-gray-200/50 flex items-center justify-between lg:p-4">
                  <h3 id="format-controls-title" className="mobile-heading font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent lg:text-gray-900 lg:bg-none lg:text-clip-auto">Format Options</h3>
                  <button
                    onClick={() => setShowControls(false)}
                    className="touch-target text-gray-400 hover:text-gray-600 transition-all duration-200 hover:scale-110 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                    aria-label="Close format options"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="mobile-card lg:p-4">
                  <FormatControls onToggleCollapse={() => setShowControls(false)} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/70 backdrop-blur-lg border-t border-white/30 mt-auto shadow-lg shadow-blue-500/5" role="contentinfo">
        <div className="max-w-7xl mx-auto mobile-padding sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="font-body text-gray-600 text-sm sm:text-base">
              <span className="bg-gradient-to-r from-gray-600 to-gray-800 bg-clip-text text-transparent font-medium">TextFlow - Transform your text into beautiful, readable content</span>
            </div>
            
            <nav className="flex items-center gap-4 font-caption text-gray-500 text-sm" aria-label="Footer navigation">
              <span className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full border border-green-200" role="status" aria-label="Application status">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-gentle-glow" aria-hidden="true"></span>
                <span className="text-green-700 font-medium">Privacy-first • Client-side processing</span>
              </span>
              <span aria-hidden="true" className="text-gray-300">•</span>
              <a 
                href="#about" 
                className="hover:text-gray-700 transition-all duration-200 hover:underline px-2 py-1 rounded hover:bg-gray-100"
                aria-label="Learn more about TextFlow"
              >
                About
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Editor;