'use client'

import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import PropertiesPanel from './components/PropertiesPanel'
import CodePanel from './components/CodePanel'
import CurriculumViewer from './components/CurriculumViewer'
import JSPlayground from './components/JSPlayground'
import TemplateGallery from './components/TemplateGallery'

export default function Home() {
  const [mode, setMode] = useState<'builder' | 'learn' | 'js-course'>('learn')
  const [xp, setXp] = useState(0)
  const [currentJSLesson, setCurrentJSLesson] = useState<any>(null)
  const [showTemplateGallery, setShowTemplateGallery] = useState(false)
  const [jsCourse, setJsCourse] = useState<any>(null)
  const [elements, setElements] = useState<any[]>([])
  const [selectedElement, setSelectedElement] = useState<any>({ id: 'root', type: 'root', styles: { minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' } })
  const [elementCounter, setElementCounter] = useState(0)
  const [currentLesson, setCurrentLesson] = useState<any>(null)
  const [rootStyles, setRootStyles] = useState({ minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' })
  const [focusedCSSProperty, setFocusedCSSProperty] = useState<string | null>(null)
  const [cssPlaygroundActive, setCssPlaygroundActive] = useState(false)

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

  const handleXPGain = (earned: number) => {
    setXp(prev => prev + earned)
  }

  const startJSLesson = (lesson: any) => {
    setCurrentJSLesson(lesson)
    setMode('js-course')
  }

  const loadJSCourse = async () => {
    setMode('js-course')
    if (!jsCourse) {
      const res = await fetch('/curriculum/js-course.json')
      const data = await res.json()
      setJsCourse(data)
      setCurrentJSLesson(data.lessons[0])
    }
  }

  const startPractice = (lesson: any) => {
    setCssPlaygroundActive(false)
    setElements([])
    setElementCounter(0)
    setSelectedElement({ id: 'root', type: 'root', styles: { minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' } })
    setRootStyles({ minHeight: '400px', padding: '20px', backgroundColor: '#ffffff' })
    setCurrentLesson(lesson)
    setMode('builder')
  }

  const loadCSSPlayground = () => {
    setCssPlaygroundActive(true)
    setElements([
      { id: 1, type: 'heading', text: 'CSS Playground', tag: 'h1', styles: { color: '#667eea', textAlign: 'center', fontSize: '36px', marginBottom: '20px' } },
      { id: 2, type: 'paragraph', text: 'Click any element below to select it, then use CSS properties from the sidebar to style it!', styles: { textAlign: 'center', color: '#666', marginBottom: '30px' } },
      { id: 3, type: 'div', className: 'card-container', children: [
        { id: 'c1', type: 'heading', text: 'Card Title', tag: 'h3', styles: { color: '#333', marginBottom: '10px' } },
        { id: 'c2', type: 'paragraph', text: 'This is a card with some content. Try changing its background, padding, or border!', styles: { color: '#666', lineHeight: '1.6' } },
        { id: 'c3', type: 'button', text: 'Card Button', styles: { backgroundColor: '#667eea', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '6px' } }
      ], styles: { backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '12px', marginBottom: '20px', border: '2px solid #e9ecef' } },
      { id: 4, type: 'div', className: 'flex-container', children: [
        { id: 'f1', type: 'div', className: 'box', children: [{ id: 'fb1', type: 'paragraph', text: 'Box 1', styles: { margin: '0', fontWeight: 'bold' } }], styles: { backgroundColor: '#ff6b6b', padding: '20px', borderRadius: '8px', color: 'white', textAlign: 'center' } },
        { id: 'f2', type: 'div', className: 'box', children: [{ id: 'fb2', type: 'paragraph', text: 'Box 2', styles: { margin: '0', fontWeight: 'bold' } }], styles: { backgroundColor: '#51cf66', padding: '20px', borderRadius: '8px', color: 'white', textAlign: 'center' } },
        { id: 'f3', type: 'div', className: 'box', children: [{ id: 'fb3', type: 'paragraph', text: 'Box 3', styles: { margin: '0', fontWeight: 'bold' } }], styles: { backgroundColor: '#ffd43b', padding: '20px', borderRadius: '8px', color: 'white', textAlign: 'center' } }
      ], styles: { display: 'flex', gap: '15px', marginBottom: '20px', justifyContent: 'space-between' } },
      { id: 5, type: 'button', text: 'Primary Button', styles: { backgroundColor: '#667eea', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', marginRight: '10px' } },
      { id: 6, type: 'button', text: 'Secondary Button', styles: { backgroundColor: 'transparent', color: '#667eea', padding: '12px 30px', border: '2px solid #667eea', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold' } },
      { id: 7, type: 'image', url: 'https://via.placeholder.com/600x300/667eea/ffffff?text=Practice+Image', alt: 'Practice Image', styles: { width: '100%', borderRadius: '12px', marginTop: '20px' } }
    ])
    setElementCounter(7)
    setSelectedElement({ id: 'root', type: 'root', styles: rootStyles })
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
          <button className={mode === 'learn' ? 'active' : ''} onClick={() => setMode('learn')}>📚 Learn</button>
          <button className={mode === 'builder' ? 'active' : ''} onClick={() => setMode('builder')}>🛠️ Build</button>
          <button className={mode === 'js-course' ? 'active' : ''} onClick={loadJSCourse}>⚡ JS Course</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {mode === 'builder' && elements.length > 0 && (
            <button onClick={saveWebsite} style={{ padding: '7px 14px', background: 'linear-gradient(135deg,#10b981,#059669)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, fontSize: '13px' }}>💾 Export</button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: xp > 0 ? 'linear-gradient(135deg,#7c3aed,#4f46e5)' : 'rgba(255,255,255,0.08)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 700, color: xp > 0 ? 'white' : 'rgba(255,255,255,0.4)' }}>
            ⭐ {xp} XP
          </div>
        </div>
      </header>

      {showTemplateGallery && (
        <TemplateGallery
          onSelectLesson={(lesson) => {
            setCurrentJSLesson(lesson);
            setMode('js-course');
            setShowTemplateGallery(false);
          }}
          onClose={() => setShowTemplateGallery(false)}
        />
      )}

      {mode === 'learn' ? (
        <CurriculumViewer onStartPractice={startPractice} />
      ) : mode === 'js-course' ? (
        <div style={{ display: 'flex', height: 'calc(100vh - 80px)' }}>
          {/* Lesson List Sidebar */}
          <div style={{ width: '220px', borderRight: '1px solid #e5e7eb', overflowY: 'auto', padding: '12px', background: '#f9fafb' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '12px', color: '#374151' }}>📚 Lessons</div>
            {jsCourse?.lessons.map((lesson: any) => (
              <div
                key={lesson.id}
                onClick={() => setCurrentJSLesson(lesson)}
                style={{
                  padding: '10px',
                  marginBottom: '6px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  background: currentJSLesson?.id === lesson.id ? '#ede9fe' : 'white',
                  border: currentJSLesson?.id === lesson.id ? '2px solid #7c3aed' : '1px solid #e5e7eb',
                  fontSize: '13px'
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#374151' }}>{lesson.id}. {lesson.title}</div>
                <div style={{ color: '#6b7280', fontSize: '11px', marginTop: '2px' }}>+{lesson.xpReward} XP</div>
              </div>
            ))}
            <button
              onClick={() => setShowTemplateGallery(true)}
              style={{ width: '100%', marginTop: '12px', padding: '10px', background: '#7c3aed', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              🎨 Templates
            </button>
          </div>

          {/* JS Playground */}
          <div style={{ flex: 1 }}>
            {currentJSLesson ? (
              <JSPlayground
                lesson={currentJSLesson}
                onComplete={handleXPGain}
                currentXP={xp}
              />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#6b7280' }}>
                Select a lesson to start!
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {currentLesson && (
            <div className="lesson-banner">
              <div className="lesson-info">
                <h3>📖 {currentLesson.title}</h3>
                <p>{currentLesson.task}</p>
              </div>
              <div className="lesson-actions">
                <button 
                  className="back-to-learn"
                  onClick={() => {
                    setCurrentLesson(null)
                    setMode('learn')
                  }}
                >
                  📚 Back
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
          
          <div className="main-layout">
            <Sidebar 
              onAddElement={addElement}
              onClear={clearCanvas}
              onSave={saveWebsite}
              onSelectCSSProperty={(property, defaultValue) => {
                if (!cssPlaygroundActive) {
                  loadCSSPlayground()
                }
                setFocusedCSSProperty(property)
                if (!selectedElement) {
                  setSelectedElement({ id: 'root', type: 'root', styles: rootStyles })
                }
              }}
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
                focusedProperty={focusedCSSProperty}
                onPropertyFocusChange={setFocusedCSSProperty}
              />
              
              <CodePanel elements={elements} rootStyles={rootStyles} selectedElement={selectedElement} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
