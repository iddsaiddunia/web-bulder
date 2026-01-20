'use client'

import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import PropertiesPanel from './components/PropertiesPanel'
import CodePanel from './components/CodePanel'
import CurriculumViewer from './components/CurriculumViewer'

export default function Home() {
  const [mode, setMode] = useState<'builder' | 'learn'>('learn')
  const [elements, setElements] = useState<any[]>([])
  const [selectedElement, setSelectedElement] = useState<any>({ id: 'root', type: 'root', styles: { minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' } })
  const [elementCounter, setElementCounter] = useState(0)
  const [currentLesson, setCurrentLesson] = useState<any>(null)
  const [rootStyles, setRootStyles] = useState({ minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' })

  const addElement = (type: string, properties: any) => {
    const newElement = {
      id: elementCounter + 1,
      type,
      ...properties
    }
    setElements([...elements, newElement])
    setElementCounter(elementCounter + 1)
  }

  const updateElement = (id: number | string, property: string, value: any, childIndex?: number, childProperty?: string, childValue?: any) => {
    if (id === 'root') {
      // Update root container styles
      setRootStyles({ ...rootStyles, [property]: value })
      setSelectedElement({ ...selectedElement, styles: { ...selectedElement.styles, [property]: value } })
    } else if (property === 'childProperty' && childIndex !== undefined) {
      // Update child element property
      setElements(elements.map(el => {
        if (el.id === id && el.type === 'div') {
          const updatedChildren = [...(el.children || [])]
          updatedChildren[childIndex] = { ...updatedChildren[childIndex], [childProperty!]: childValue }
          return { ...el, children: updatedChildren }
        }
        return el
      }))
      if (selectedElement?.parentId === id && selectedElement?.childIndex === childIndex) {
        setSelectedElement({ ...selectedElement, [childProperty!]: childValue })
      }
    } else if (property === 'childStyles' && childIndex !== undefined) {
      // Update child element styles
      setElements(elements.map(el => {
        if (el.id === id && el.type === 'div') {
          const updatedChildren = [...(el.children || [])]
          updatedChildren[childIndex] = { ...updatedChildren[childIndex], styles: childValue }
          return { ...el, children: updatedChildren }
        }
        return el
      }))
      if (selectedElement?.parentId === id && selectedElement?.childIndex === childIndex) {
        setSelectedElement({ ...selectedElement, styles: childValue })
      }
    } else {
      // Update regular element
      setElements(elements.map(el => 
        el.id === id ? { ...el, [property]: value } : el
      ))
      if (selectedElement?.id === id) {
        setSelectedElement({ ...selectedElement, [property]: value })
      }
    }
  }

  const updateChildElement = (parentId: number, childIndex: number, property: string, value: any) => {
    setElements(elements.map(el => {
      if (el.id === parentId && el.type === 'div') {
        const updatedChildren = [...(el.children || [])]
        updatedChildren[childIndex] = { ...updatedChildren[childIndex], [property]: value }
        return { ...el, children: updatedChildren }
      }
      return el
    }))
  }

  const addElementToContainer = (containerId: number, newElement: any) => {
    setElements(elements.map(el => {
      if (el.id === containerId && el.type === 'div') {
        const updatedChildren = [...(el.children || []), { ...newElement, id: elementCounter + 1, parentId: containerId, childIndex: el.children?.length || 0 }]
        setElementCounter(elementCounter + 1)
        return { ...el, children: updatedChildren }
      }
      return el
    }))
  }

  const deleteElement = (id: number) => {
    setElements(elements.filter(el => el.id !== id))
    if (selectedElement?.id === id) {
      setSelectedElement(null)
    }
  }

  const clearCanvas = () => {
    if (confirm('Clear everything?')) {
      setElements([])
      setSelectedElement(null)
      setElementCounter(0)
    }
  }

  const saveWebsite = () => {
    const html = generateHTML()
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'my-website.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const startPractice = (lesson: any) => {
    setCurrentLesson(lesson)
    setMode('builder')
    
    if (lesson.elements) {
      lesson.elements.forEach((elementType: string, index: number) => {
        setTimeout(() => {
          const elementDefaults: Record<string, any> = {
            heading: { text: 'Practice Heading', styles: {} },
            paragraph: { text: 'Practice paragraph text...', styles: {} },
            button: { text: 'Practice Button', styles: {} },
            image: { url: 'https://via.placeholder.com/400x200/667eea/ffffff?text=Practice+Image', alt: 'Practice Image', styles: {} },
            div: { className: 'container', children: [], styles: {} }
          }
          
          if (elementDefaults[elementType]) {
            addElement(elementType, elementDefaults[elementType])
          }
        }, index * 500)
      })
    }
  }

  const generateHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; max-width: 1200px; margin: 0 auto; }
    </style>
</head>
<body>
    <h1>Generated Website</h1>
    <p>Elements: ${elements.length}</p>
</body>
</html>`
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🎨 KidsWeb Builder</h1>
        <div className="mode-toggle">
          <button 
            className={mode === 'learn' ? 'active' : ''}
            onClick={() => setMode('learn')}
          >
            📚 Learn
          </button>
          <button 
            className={mode === 'builder' ? 'active' : ''}
            onClick={() => setMode('builder')}
          >
            🛠️ Build
          </button>
        </div>
      </header>

      {mode === 'learn' ? (
        <CurriculumViewer onStartPractice={startPractice} />
      ) : (
        <div className="main-layout">
          {currentLesson && (
            <div className="lesson-banner">
              <div className="lesson-info">
                <h3>📖 {currentLesson.title}</h3>
                <p>{currentLesson.task}</p>
                {currentLesson.elements && (
                  <div className="suggested-elements">
                    <small>Suggested elements: {currentLesson.elements.join(', ')}</small>
                  </div>
                )}
              </div>
              <div className="lesson-actions">
                <button 
                  className="back-to-learn"
                  onClick={() => {
                    setCurrentLesson(null)
                    setMode('learn')
                  }}
                >
                  📚 Back to Lessons
                </button>
                <button 
                  className="close-lesson"
                  onClick={() => setCurrentLesson(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          )}
          
          <Sidebar 
            onAddElement={addElement}
            onClear={clearCanvas}
            onSave={saveWebsite}
          />
          
          <Canvas 
            elements={elements}
            selectedElement={selectedElement}
            onSelectElement={setSelectedElement}
            onDeleteElement={deleteElement}
            onAddElementToContainer={addElementToContainer}
            rootStyles={rootStyles}
            addElement={addElement}
          />
          
          <div className="right-panel">
            <PropertiesPanel 
              selectedElement={selectedElement}
              onUpdateProperty={updateElement}
            />
            
            <CodePanel elements={elements} />
          </div>
        </div>
      )}
    </div>
  )
}
