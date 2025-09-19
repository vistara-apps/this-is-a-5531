import React, { useState } from 'react'
import { X, Copy, Check } from 'lucide-react'

const EmbedCodeModal = ({ calculator, onClose }) => {
  const [embedType, setEmbedType] = useState('iframe')
  const [copied, setCopied] = useState(false)
  
  const baseUrl = window.location.origin
  const embedUrl = `${baseUrl}/embed/${calculator.id}`
  
  const generateEmbedCode = () => {
    switch (embedType) {
      case 'iframe':
        return `<iframe 
  src="${embedUrl}"
  width="400" 
  height="600" 
  frameborder="0"
  style="border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
</iframe>`
      
      case 'script':
        return `<div id="calcify-calculator-${calculator.id}"></div>
<script>
  (function() {
    var iframe = document.createElement('iframe');
    iframe.src = '${embedUrl}';
    iframe.width = '400';
    iframe.height = '600';
    iframe.frameBorder = '0';
    iframe.style.borderRadius = '16px';
    iframe.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    document.getElementById('calcify-calculator-${calculator.id}').appendChild(iframe);
  })();
</script>`
      
      case 'link':
        return `<a href="${embedUrl}" target="_blank" 
   style="display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: 600;">
  Open ${calculator.name} Calculator
</a>`
      
      default:
        return ''
    }
  }
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateEmbedCode())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              Embed Calculator
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          {/* Calculator Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-text-primary">{calculator.name}</h3>
            <p className="text-sm text-text-secondary mt-1">{calculator.description}</p>
          </div>
          
          {/* Embed Type Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-text-primary">
              Embed Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setEmbedType('iframe')}
                className={`p-3 text-left border rounded-lg transition-colors ${
                  embedType === 'iframe'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">iframe</div>
                <div className="text-xs text-text-secondary">Simple embed</div>
              </button>
              
              <button
                onClick={() => setEmbedType('script')}
                className={`p-3 text-left border rounded-lg transition-colors ${
                  embedType === 'script'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">JavaScript</div>
                <div className="text-xs text-text-secondary">Dynamic loading</div>
              </button>
              
              <button
                onClick={() => setEmbedType('link')}
                className={`p-3 text-left border rounded-lg transition-colors ${
                  embedType === 'link'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Link</div>
                <div className="text-xs text-text-secondary">Simple button</div>
              </button>
            </div>
          </div>
          
          {/* Code Display */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-text-primary">
                Embed Code
              </label>
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
              <pre className="text-sm whitespace-pre-wrap font-mono">
                {generateEmbedCode()}
              </pre>
            </div>
          </div>
          
          {/* Preview URL */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-text-primary">
              Direct Link
            </label>
            <div className="flex">
              <input
                type="text"
                value={embedUrl}
                readOnly
                className="flex-1 px-3 py-2 border rounded-l-lg bg-gray-50 text-sm"
              />
              <button
                onClick={() => navigator.clipboard.writeText(embedUrl)}
                className="px-3 py-2 bg-gray-200 border border-l-0 rounded-r-lg hover:bg-gray-300 transition-colors"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">How to use:</h4>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Copy the embed code above</li>
              <li>Paste it into your website's HTML</li>
              <li>The calculator will appear on your page</li>
              <li>Visitors can use it without leaving your site</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmbedCodeModal