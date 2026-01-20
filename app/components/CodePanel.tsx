'use client'

import { useState } from 'react'

interface CodePanelProps {
  elements: any[]
}

export default function CodePanel({ elements }: CodePanelProps) {
  const [activeTab, setActiveTab] = useState('html')

  const generateHTML = () => {
    let html = '<!DOCTYPE html>\n<html>\n<head>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n\n'
    
    elements.forEach(el => {
      if (el.type === 'heading') {
        html += `  <h2 id="element-${el.id}">${el.text}</h2>\n`
      } else if (el.type === 'paragraph') {
        html += `  <p id="element-${el.id}">${el.text}</p>\n`
      } else if (el.type === 'button') {
        html += `  <button id="element-${el.id}" onclick="handleClick()">${el.text}</button>\n`
      } else if (el.type === 'image') {
        html += `  <img id="element-${el.id}" src="${el.url}">\n`
      } else if (el.type === 'colorbox') {
        html += `  <div id="element-${el.id}" class="colorbox"></div>\n`
      }
    })
    
    html += '\n  <script src="script.js"></script>\n</body>\n</html>'
    return html
  }

  const generateCSS = () => {
    let css = '/* Your Website Styles */\n\nbody {\n  font-family: Arial, sans-serif;\n  padding: 20px;\n}\n\n'
    
    elements.forEach(el => {
      if (el.type === 'heading') {
        css += `#element-${el.id} {\n  color: ${el.color};\n  font-size: ${el.fontSize}px;\n}\n\n`
      } else if (el.type === 'paragraph') {
        css += `#element-${el.id} {\n  color: ${el.color};\n  font-size: ${el.fontSize}px;\n}\n\n`
      } else if (el.type === 'button') {
        css += `#element-${el.id} {\n  background-color: ${el.bgColor};\n  color: ${el.textColor};\n  font-size: ${el.fontSize}px;\n  padding: 12px 24px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n\n`
      } else if (el.type === 'image') {
        css += `#element-${el.id} {\n  width: ${el.width}%;\n  border-radius: 8px;\n}\n\n`
      } else if (el.type === 'colorbox') {
        css += `#element-${el.id} {\n  background-color: ${el.bgColor};\n  height: ${el.height}px;\n  border-radius: 8px;\n}\n\n`
      }
    })
    
    return css
  }

  const generateJS = () => {
    return `// Your Website JavaScript

function handleClick() {
  alert('Button clicked! 🎉');
}

// Add more functions here!`
  }

  return (
    <div className="code-panel">
      <div className="section-header">💻 Live Code</div>
      <div className="code-tabs">
        <button 
          className={`tab-btn ${activeTab === 'html' ? 'active' : ''}`}
          onClick={() => setActiveTab('html')}
        >
          HTML
        </button>
        <button 
          className={`tab-btn ${activeTab === 'css' ? 'active' : ''}`}
          onClick={() => setActiveTab('css')}
        >
          CSS
        </button>
        <button 
          className={`tab-btn ${activeTab === 'js' ? 'active' : ''}`}
          onClick={() => setActiveTab('js')}
        >
          JS
        </button>
      </div>
      <div className="code-content">
        <pre className={`code-display ${activeTab === 'html' ? 'active' : ''}`}>
          {generateHTML()}
        </pre>
        <pre className={`code-display ${activeTab === 'css' ? 'active' : ''}`}>
          {generateCSS()}
        </pre>
        <pre className={`code-display ${activeTab === 'js' ? 'active' : ''}`}>
          {generateJS()}
        </pre>
      </div>
    </div>
  )
}
