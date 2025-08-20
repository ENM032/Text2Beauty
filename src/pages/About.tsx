// TextFlow - About Page
// Provides usage instructions, features overview, and application information

import React from 'react';
import { 
  ArrowLeft, 
  Zap, 
  Shield, 
  Smartphone, 
  Copy, 
  Download, 
  Settings,
  FileText,
  Eye,
  BarChart3,
  CheckCircle,
  Lightbulb,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Real-time Processing',
      description: 'See your text transform instantly as you type with intelligent debouncing for optimal performance.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Privacy-First',
      description: 'All processing happens locally in your browser. Your text never leaves your device.'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile Responsive',
      description: 'Seamless experience across all devices with adaptive tabbed interface for mobile users.'
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: 'Customizable Options',
      description: 'Fine-tune formatting with advanced controls for paragraph detection and text processing.'
    },
    {
      icon: <Copy className="w-6 h-6" />,
      title: 'Easy Export',
      description: 'Copy to clipboard or download as text file with detailed processing statistics.'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Processing Insights',
      description: 'Get detailed statistics about paragraphs, sentences, words, and processing time.'
    }
  ];

  const usageSteps = [
    {
      step: 1,
      title: 'Paste Your Text',
      description: 'Copy and paste unformatted text into the input area. TextFlow supports up to 10,000 characters.',
      icon: <FileText className="w-5 h-5" />
    },
    {
      step: 2,
      title: 'Watch the Magic',
      description: 'TextFlow automatically detects paragraphs, fixes punctuation, and formats your text in real-time.',
      icon: <Zap className="w-5 h-5" />
    },
    {
      step: 3,
      title: 'Customize Settings',
      description: 'Use the options panel to fine-tune paragraph detection, capitalization, and other formatting rules.',
      icon: <Settings className="w-5 h-5" />
    },
    {
      step: 4,
      title: 'Review & Export',
      description: 'Preview the formatted result and export via copy to clipboard or download as a text file.',
      icon: <Eye className="w-5 h-5" />
    }
  ];

  const tips = [
    'TextFlow works best with unformatted text from emails, documents, or web content.',
    'Enable "Auto-detect Paragraphs" for automatic paragraph separation based on content patterns.',
    'Use "Preserve Line Breaks" when working with poetry or formatted content.',
    'Adjust "Minimum Paragraph Length" to control how aggressively text is split into paragraphs.',
    'Save your preferred settings to automatically apply them to future text processing.',
    'The processing statistics help you understand the structure of your formatted text.'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link 
              to="/"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Editor</span>
            </Link>
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TF</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TextFlow</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About TextFlow
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform messy, unformatted text into beautiful, readable content with intelligent 
            paragraph detection and customizable formatting options.
          </p>
        </div>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Key Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-blue-600 mb-3">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Use */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            How to Use TextFlow
          </h2>
          
          <div className="space-y-6">
            {usageSteps.map((step) => (
              <div 
                key={step.step}
                className="flex gap-4 p-6 bg-white rounded-xl border border-gray-200"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-blue-600">
                      {step.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips & Best Practices */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Tips & Best Practices
          </h2>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              <h3 className="text-lg font-semibold text-gray-900">Pro Tips</h3>
            </div>
            
            <ul className="space-y-3">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Technical Details */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Technical Details
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy & Security</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• All processing happens locally in your browser</li>
                <li>• No data is sent to external servers</li>
                <li>• No tracking or analytics</li>
                <li>• Open source and transparent</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Supports up to 10,000 characters</li>
                <li>• Real-time processing with debouncing</li>
                <li>• Optimized algorithms for speed</li>
                <li>• Responsive design for all devices</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 p-8 rounded-xl text-white">
            <Heart className="w-8 h-8 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              Ready to beautify your text?
            </h2>
            <p className="text-blue-100 mb-6">
              Start transforming your unformatted text into beautiful, readable content.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Start Using TextFlow
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p className="mb-2">
              TextFlow - Beautiful text formatting made simple
            </p>
            <p>
              Built with ❤️ for better text readability • Privacy-first • Open Source
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;