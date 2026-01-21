'use client'

import { useState, useEffect, useRef } from 'react'

interface CodePanelProps {
  elements: any[]
  rootStyles: any
  selectedElement: any
}

export default function CodePanel({ elements, rootStyles, selectedElement }: CodePanelProps) {
  const [activeTab, setActiveTab] = useState('html')
  const [highlightedLines, setHighlightedLines] = useState<Set<number>>(new Set())
  const prevCodeRef = useRef('')

  useEffect(() => {
    const currentCode = activeTab === 'html' ? generateHTML() : activeTab === 'css' ? generateCSS() : generateJS()
    if (prevCodeRef.current && prevCodeRef.current !== currentCode) {
      // Highlight changed lines
      const prevLines = prevCodeRef.current.split('\n')
      const currentLines = currentCode.split('\n')
      const changed = new Set<number>()
      
      currentLines.forEach((line, index) => {
        if (prevLines[index] !== line) {
          changed.add(index)
        }
      })
      
      setHighlightedLines(changed)
      setTimeout(() => setHighlightedLines(new Set()), 2000)
    }
    prevCodeRef.current = currentCode
  }, [elements, rootStyles, selectedElement, activeTab])

  const generateHTML = () => {
    let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n\n'
    
    elements.forEach(el => {
      if (el.type === 'div') {
        html += `  <div id="element-${el.id}" class="container">\n`
        if (el.children?.length > 0) {
          el.children.forEach((child: any) => {
            html += `    ${generateElementHTML(child)}\n`
          })
        }
        html += `  </div>\n`
      } else {
        html += `  ${generateElementHTML(el)}\n`
      }
    })
    
    html += '\n  <script src="script.js"></script>\n</body>\n</html>'
    return html
  }

  const generateElementHTML = (el: any) => {
    if (el.type === 'heading') {
      return `<${el.tag || 'h2'} id="element-${el.id}">${el.text}</${el.tag || 'h2'}>`
    } else if (el.type === 'paragraph') {
      return `<p id="element-${el.id}">${el.text}</p>`
    } else if (el.type === 'button') {
      return `<button id="element-${el.id}">${el.text}</button>`
    } else if (el.type === 'image') {
      return `<img id="element-${el.id}" src="${el.url}" alt="${el.alt || 'Image'}">`
    } else if (el.type === 'link') {
      return `<a id="element-${el.id}" href="${el.url}">${el.text}</a>`
    }
    return ''
  }

  const generateCSS = () => {
    let css = '/* Root Container Styles */\nbody {\n  font-family: Arial, sans-serif;\n'
    
    Object.entries(rootStyles).forEach(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
      css += `  ${cssKey}: ${value};\n`
    })
    
    css += '}\n\n'
    
    elements.forEach(el => {
      if (el.styles && Object.keys(el.styles).length > 0) {
        css += `#element-${el.id} {\n`
        Object.entries(el.styles).forEach(([key, value]) => {
          const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
          css += `  ${cssKey}: ${value};\n`
        })
        css += '}\n\n'
      }
      
      if (el.children?.length > 0) {
        el.children.forEach((child: any, idx: number) => {
          if (child.styles && Object.keys(child.styles).length > 0) {
            css += `#element-${el.id} > *:nth-child(${idx + 1}) {\n`
            Object.entries(child.styles).forEach(([key, value]) => {
              const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
              css += `  ${cssKey}: ${value};\n`
            })
            css += '}\n\n'
          }
        })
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
          {generateHTML().split('\n').map((line, index) => (
            <div 
              key={index} 
              className={`code-line ${highlightedLines.has(index) ? 'highlight' : ''}`}
            >
              {line}
            </div>
          ))}
        </pre>
        <pre className={`code-display ${activeTab === 'css' ? 'active' : ''}`}>
          {generateCSS().split('\n').map((line, index) => (
            <div 
              key={index} 
              className={`code-line ${highlightedLines.has(index) ? 'highlight' : ''}`}
            >
              {line}
            </div>
          ))}
        </pre>
        <pre className={`code-display ${activeTab === 'js' ? 'active' : ''}`}>
          {generateJS().split('\n').map((line, index) => (
            <div 
              key={index} 
              className={`code-line ${highlightedLines.has(index) ? 'highlight' : ''}`}
            >
              {line}
            </div>
          ))}
        </pre>
      </div>

      <style jsx>{`
        .code-line {
          transition: background-color 0.3s ease;
        }

        .code-line.highlight {
          background-color: rgba(255, 235, 59, 0.3);
          animation: highlightFade 2s ease-out;
        }

        @keyframes highlightFade {
          0% {
            background-color: rgba(255, 235, 59, 0.6);
          }
          100% {
            background-color: transparent;
          }
        }
      `}</style>
    </div>
  )
}
