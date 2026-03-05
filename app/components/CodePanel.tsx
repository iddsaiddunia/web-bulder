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
    elements.forEach(el => { html += `  ${generateElementHTML(el)}\n` })
    html += '\n  <script src="script.js"></script>\n</body>\n</html>'
    return html
  }

  const generateElementHTML = (el: any, indent = '  '): string => {
    const id = `id="el-${el.id}"`
    switch (el.type) {
      case 'heading': return `<${el.tag || 'h2'} ${id}>${el.text}</${el.tag || 'h2'}>`
      case 'paragraph': return `<p ${id}>${el.text}</p>`
      case 'button': return `<button ${id} onclick="handleClick_${el.id}()">${el.text}</button>`
      case 'image': return `<img ${id} src="${el.url}" alt="${el.alt || 'Image'}">`
      case 'link': return `<a ${id} href="${el.url}">${el.text}</a>`
      case 'input': return `<div>\n${indent}  <label>${el.label || 'Input'}</label>\n${indent}  <input type="text" placeholder="${el.placeholder || ''}" />\n${indent}</div>`
      case 'textarea': return `<textarea placeholder="${el.placeholder || ''}" rows="4"></textarea>`
      case 'select': return `<select>\n${(el.options || ['Option 1','Option 2']).map((o: string) => `${indent}  <option>${o}</option>`).join('\n')}\n${indent}</select>`
      case 'list': return el.listType === 'ordered'
        ? `<ol ${id}>\n${(el.items || []).map((i: string) => `${indent}  <li>${i}</li>`).join('\n')}\n${indent}</ol>`
        : `<ul ${id}>\n${(el.items || []).map((i: string) => `${indent}  <li>${i}</li>`).join('\n')}\n${indent}</ul>`
      case 'table': return `<table ${id}>\n${indent}  <thead><tr>${(el.headers || []).map((h: string) => `<th>${h}</th>`).join('')}</tr></thead>\n${indent}  <tbody>${(el.rows || []).map((r: string[]) => `<tr>${r.map((c: string) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>\n${indent}</table>`
      case 'form': return `<form ${id}>\n${(el.fields || []).map((f: any) => `${indent}  <label>${f.label}</label>\n${indent}  <input type="${f.type}" placeholder="${f.placeholder}" />`).join('\n')}\n${indent}  <button type="submit">Submit</button>\n${indent}</form>`
      case 'div': return `<div ${id}>\n${(el.children || []).map((c: any) => `${indent}  ${generateElementHTML(c, indent + '  ')}`).join('\n')}\n${indent}</div>`
      case 'navbar': return `<nav ${id}>\n${indent}  <div class="nav-links">\n${(el.items || []).map((i: string) => `${indent}    <a href="#">${i}</a>`).join('\n')}\n${indent}  </div>\n${indent}</nav>`
      case 'card': return `<div ${id} class="card">\n${indent}  <h3>${el.title || 'Card Title'}</h3>\n${indent}  <p>${el.content || 'Card content'}</p>\n${indent}</div>`
      case 'modal': return `<button onclick="document.getElementById('modal-${el.id}').style.display='flex'">${el.triggerText || 'Open Modal'}</button>\n${indent}<div id="modal-${el.id}" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.5);align-items:center;justify-content:center">\n${indent}  <div style="background:white;padding:30px;border-radius:12px">\n${indent}    <h3>${el.title || 'Modal Title'}</h3>\n${indent}    <p>${el.content || 'Modal content'}</p>\n${indent}    <button onclick="document.getElementById('modal-${el.id}').style.display='none'">Close</button>\n${indent}  </div>\n${indent}</div>`
      case 'accordion': return `<div ${id} class="accordion">\n${(el.items || []).map((item: any, i: number) => `${indent}  <div>\n${indent}    <button onclick="toggleAccordion(${el.id},${i})">${item.title}</button>\n${indent}    <div id="acc-${el.id}-${i}" style="display:none">${item.content}</div>\n${indent}  </div>`).join('\n')}\n${indent}</div>`
      case 'tabs': return `<div ${id}>\n${indent}  <div class="tab-buttons">\n${(el.tabs || []).map((t: any, i: number) => `${indent}    <button onclick="showTab(${el.id},${i})">${t.title}</button>`).join('\n')}\n${indent}  </div>\n${(el.tabs || []).map((t: any, i: number) => `${indent}  <div id="tab-${el.id}-${i}" style="display:${i===0?'block':'none'}">${t.content}</div>`).join('\n')}\n${indent}</div>`
      case 'progress': return `<div ${id}>\n${indent}  <div style="width:100%;background:#e9ecef;border-radius:10px">\n${indent}    <div style="width:${el.value || 0}%;background:${el.color || '#667eea'};height:20px;border-radius:10px"></div>\n${indent}  </div>\n${indent}</div>`
      case 'counter': return `<div ${id}>\n${indent}  <h3 id="count-${el.id}">${el.initialValue || 0}</h3>\n${indent}  <button onclick="changeCount(${el.id},-${el.step || 1})">-</button>\n${indent}  <button onclick="changeCount(${el.id},${el.step || 1})">+</button>\n${indent}</div>`
      case 'toggle': return `<label>\n${indent}  <input type="checkbox" id="toggle-${el.id}" ${el.initialState ? 'checked' : ''} />\n${indent}  ${el.label || 'Toggle'}\n${indent}</label>`
      case 'slider': return `<div>\n${indent}  <label>${el.label || 'Slider'}: <span id="slider-val-${el.id}">${el.value || 50}</span></label>\n${indent}  <input type="range" min="${el.min || 0}" max="${el.max || 100}" value="${el.value || 50}" oninput="document.getElementById('slider-val-${el.id}').textContent=this.value" />\n${indent}</div>`
      case 'js-onclick': return `<button onclick="handleClick_${el.id}()">${el.label || 'Click Me!'}</button>`
      case 'js-timer': return `<div id="timer-${el.id}">${el.duration || 10}</div>\n${indent}<button onclick="startTimer(${el.id},${el.duration || 10})">Start</button>\n${indent}<button onclick="resetTimer(${el.id},${el.duration || 10})">Reset</button>`
      case 'js-animation': return `<div id="anim-${el.id}" class="animated-box">Animated Box ✨</div>`
      default: return ''
    }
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
    const lines: string[] = ['// Generated JavaScript\n']
    const hasButtons = elements.some(el => el.type === 'button' || el.type === 'js-onclick')
    const hasCounter = elements.some(el => el.type === 'counter')
    const hasTimer = elements.some(el => el.type === 'js-timer')
    const hasAccordion = elements.some(el => el.type === 'accordion')
    const hasTabs = elements.some(el => el.type === 'tabs')
    const hasAnimation = elements.some(el => el.type === 'js-animation')

    elements.filter(el => el.type === 'button' || el.type === 'js-onclick').forEach(el => {
      lines.push(`function handleClick_${el.id}() {\n  alert('${el.text || el.label || 'Clicked!'} 🎉');\n}`)
    })
    if (hasCounter) lines.push(`const counts = {};\nfunction changeCount(id, step) {\n  counts[id] = (counts[id] || 0) + step;\n  document.getElementById('count-' + id).textContent = counts[id];\n}`)
    if (hasTimer) lines.push(`const timerIntervals = {};\nfunction startTimer(id, duration) {\n  clearInterval(timerIntervals[id]);\n  let t = duration;\n  const el = document.getElementById('timer-' + id);\n  timerIntervals[id] = setInterval(() => {\n    el.textContent = --t + 's';\n    if (t <= 0) clearInterval(timerIntervals[id]);\n  }, 1000);\n}\nfunction resetTimer(id, duration) {\n  clearInterval(timerIntervals[id]);\n  document.getElementById('timer-' + id).textContent = duration + 's';\n}`)
    if (hasAccordion) lines.push(`function toggleAccordion(id, idx) {\n  const el = document.getElementById('acc-' + id + '-' + idx);\n  el.style.display = el.style.display === 'none' ? 'block' : 'none';\n}`)
    if (hasTabs) lines.push(`function showTab(id, idx) {\n  document.querySelectorAll('[id^="tab-' + id + '-"]').forEach((el, i) => {\n    el.style.display = i === idx ? 'block' : 'none';\n  });\n}`)
    if (hasAnimation) {
      elements.filter(el => el.type === 'js-animation').forEach(el => {
        lines.push(`document.getElementById('anim-${el.id}').style.animation = '${el.animationType || 'fadeIn'} ${el.duration || '1s'} ease infinite alternate';`)
      })
    }
    if (lines.length === 1) lines.push('// Add interactive elements to generate JavaScript code!')
    return lines.join('\n\n')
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
