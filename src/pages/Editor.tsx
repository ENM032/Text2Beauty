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
    <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
      <button
        onClick={() => setActiveTab('input')}
        className={`
          flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all
          ${activeTab === 'input'
            ? 'bg-white text-blue-600 shadow-sm'
            : 'text-gray-600 hover:text-gray-900'
          }
        `}
      >
        <Smartphone className="w-4 h-4" />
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
      >
        <Monitor className="w-4 h-4" />
        Preview
      </button>
    </div>
  );

  // Desktop layout
  const DesktopLayout = () => (
    <div className="flex gap-6 h-full">
      {/* Left Panel - Input */}
      <div className="flex-1 min-w-0">
        <TextInput />
      </div>
      
      {/* Right Panel - Preview */}
      <div className="flex-1 min-w-0">
        <TextPreview />
      </div>
    </div>
  );

  // Mobile layout
  const MobileLayout = () => (
    <div className="h-full">
      <MobileTabBar />
      
      <div className="h-[calc(100%-4rem)]">
        {activeTab === 'input' ? (
          <TextInput />
        ) : (
          <TextPreview />
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TF</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TextFlow</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Beautiful text formatting</p>
              </div>
            </div>
            
            {/* Controls Toggle */}
            <div className="flex items-center gap-3">
              {/* Desktop view indicator */}
              {!isMobile && (
                <div className="hidden lg:flex items-center gap-1 text-xs text-gray-500">
                  <Monitor className="w-3 h-3" />
                  Desktop View
                </div>
              )}
              
              {/* Mobile view indicator */}
              {isMobile && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Smartphone className="w-3 h-3" />
                  Mobile View
                </div>
              )}
              
              <button
                onClick={() => setShowControls(!showControls)}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${showControls
                    ? 'bg-purple-100 text-purple-700 border border-purple-200'
                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                  }
                `}
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Options</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
          {/* Editor Area */}
          <div className="flex-1 min-w-0">
            {isMobile ? <MobileLayout /> : <DesktopLayout />}
          </div>
          
          {/* Format Controls Sidebar */}
          {showControls && (
            <div className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24">
                <FormatControls 
                  onToggleCollapse={() => setShowControls(false)}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-500">
              <span>TextFlow - Transform your text into beautiful, readable content</span>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span>Privacy-first • Client-side processing</span>
              <span>•</span>
              <a 
                href="#about" 
                className="hover:text-gray-600 transition-colors"
              >
                About
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Editor;