import React, { useState } from 'react';

interface CanvasProps {
  elements: any[]
  selectedElement: any
  onSelectElement: (element: any) => void
  onDeleteElement: (id: number) => void
  onAddElementToContainer: (containerId: number, element: any) => void
  rootStyles: any
  addElement: (type: string, properties: any) => void
}

export default function Canvas({ elements, selectedElement, onSelectElement, onDeleteElement, onAddElementToContainer, rootStyles, addElement }: CanvasProps) {
  const [counters, setCounters] = useState<{[key: number]: number}>({});
  const [toggles, setToggles] = useState<{[key: number]: boolean}>({});
  const [sliders, setSliders] = useState<{[key: number]: number}>({});
  const [activeTab, setActiveTab] = useState<{[key: number]: number}>({});
  const [openAccordion, setOpenAccordion] = useState<{[key: number]: number}>({});

  const renderElement = (element: any) => {
    const isSelected = selectedElement?.id === element.id
    
    return (
      <div 
        key={element.id}
        className={`canvas-element ${isSelected ? 'selected' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          onSelectElement(element)
        }}
      >
        <button 
          className="element-delete"
          onClick={(e) => {
            e.stopPropagation()
            onDeleteElement(element.id)
          }}
        >
          🗑️
        </button>
        
        {/* HTML Elements */}
        {element.type === 'div' && (
          <div 
            className={`drop-zone ${element.id}`}
            style={{ 
              minHeight: '100px',
              border: '2px dashed #007bff',
              borderRadius: '8px',
              padding: '20px',
              margin: '10px 0',
              background: '#f8f9ff',
              position: 'relative',
              ...element.styles
            }}
            onDragOver={(e) => {
              e.preventDefault()
              e.currentTarget.style.borderColor = '#28a745'
              e.currentTarget.style.backgroundColor = '#f0fff4'
            }}
            onDragLeave={(e) => {
              e.currentTarget.style.borderColor = '#007bff'
              e.currentTarget.style.backgroundColor = '#f8f9ff'
            }}
            onDrop={(e) => {
              e.preventDefault()
              e.stopPropagation()
              e.currentTarget.style.borderColor = '#007bff'
              e.currentTarget.style.backgroundColor = '#f8f9ff'
              
              const elementData = e.dataTransfer.getData('application/json')
              if (elementData) {
                const newElement = JSON.parse(elementData)
                onAddElementToContainer(element.id, newElement)
              }
            }}
          >
            <div className="container-label" style={{
              position: 'absolute',
              top: '5px',
              left: '10px',
              fontSize: '12px',
              color: '#007bff',
              fontWeight: 'bold'
            }}>
              DIV Container
            </div>
            
            {element.children?.length > 0 ? (
              <div style={{ 
                display: element.styles?.display || 'block',
                flexDirection: element.styles?.flexDirection,
                justifyContent: element.styles?.justifyContent,
                alignItems: element.styles?.alignItems,
                gap: element.styles?.gap,
                gridTemplateColumns: element.styles?.gridTemplateColumns,
                gridGap: element.styles?.gridGap
              }}>
                {element.children.map((child: any, idx: number) => (
                  <div 
                    key={idx} 
                    className={`child-element ${selectedElement?.id === child.id ? 'selected' : ''}`}
                    style={{ 
                      padding: '10px',
                      margin: '5px',
                      border: selectedElement?.id === child.id ? '2px solid #51cf66' : '1px solid #e9ecef',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      position: 'relative',
                      ...child.styles
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectElement({ ...child, parentId: element.id, childIndex: idx })
                    }}
                  >
                    {selectedElement?.id === child.id && (
                      <div style={{
                        position: 'absolute',
                        top: '-10px',
                        left: '5px',
                        background: '#51cf66',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '3px',
                        fontSize: '10px',
                        fontWeight: 'bold'
                      }}>
                        Selected
                      </div>
                    )}
                    {child.type === 'heading' && React.createElement(child.tag || 'h3', { style: child.styles }, child.text)}
                    {child.type === 'paragraph' && <p style={child.styles}>{child.text}</p>}
                    {child.type === 'button' && <button style={child.styles}>{child.text}</button>}
                    {child.type === 'image' && <img src={child.url} alt={child.alt} style={{ maxWidth: '100%', ...child.styles }} />}
                    {child.type === 'link' && <a href={child.url} style={child.styles}>{child.text}</a>}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ 
                textAlign: 'center', 
                color: '#6c757d', 
                padding: '40px 20px',
                fontSize: '14px'
              }}>
                📦 Drop elements here to build layouts<br/>
                <small>Drag from sidebar or use CSS properties to style</small>
              </div>
            )}
          </div>
        )}
        {element.type === 'heading' && (
          React.createElement(
            element.tag || 'h1',
            { 
              style: { 
                margin: '10px 0',
                ...element.styles
              }
            },
            element.text
          )
        )}
        
        {element.type === 'paragraph' && (
          <p style={{ lineHeight: 1.6, margin: '10px 0', ...element.styles }}>
            {element.text}
          </p>
        )}

        {element.type === 'link' && (
          <a href={element.url} style={{ textDecoration: 'underline', cursor: 'pointer', ...element.styles }}>
            {element.text}
          </a>
        )}
        
        {element.type === 'image' && (
          <img 
            src={element.url} 
            alt={element.alt || 'Image'} 
            style={{ maxWidth: '100%', borderRadius: '8px', ...element.styles }}
          />
        )}

        {element.type === 'button' && (
          <button 
            style={{ 
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              margin: '10px 0',
              ...element.styles
            }}
            onClick={(e) => {
              e.stopPropagation()
              alert('Button clicked! Great job! 🎉')
            }}
          >
            {element.text}
          </button>
        )}

        {element.type === 'list' && (
          <div style={{ margin: '10px 0' }}>
            {element.listType === 'ordered' ? (
              <ol>
                {element.items.map((item: string, idx: number) => <li key={idx}>{item}</li>)}
              </ol>
            ) : (
              <ul>
                {element.items.map((item: string, idx: number) => <li key={idx}>{item}</li>)}
              </ul>
            )}
          </div>
        )}

        {element.type === 'form' && (
          <form style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            {element.fields.map((field: any, idx: number) => (
              <div key={idx} style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{field.label}</label>
                <input 
                  type={field.type} 
                  placeholder={field.placeholder}
                  style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                />
              </div>
            ))}
            <button type="submit" style={{ background: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px' }}>
              Submit
            </button>
          </form>
        )}

        {element.type === 'input' && (
          <div style={{ margin: '10px 0' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{element.label}</label>
            <input 
              type={element.type} 
              placeholder={element.placeholder}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
        )}

        {element.type === 'table' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', margin: '10px 0' }}>
            <thead>
              <tr>
                {element.headers.map((header: string, idx: number) => (
                  <th key={idx} style={{ border: '1px solid #ddd', padding: '8px', background: '#f8f9fa' }}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {element.rows.map((row: string[], rowIdx: number) => (
                <tr key={rowIdx}>
                  {row.map((cell: string, cellIdx: number) => (
                    <td key={cellIdx} style={{ border: '1px solid #ddd', padding: '8px' }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        
        {/* CSS Elements */}
        {element.type === 'colorbox' && (
          <div 
            style={{ 
              backgroundColor: element.bgColor, 
              height: `${element.height}px`,
              width: `${element.width || 200}px`,
              borderRadius: '8px',
              margin: '10px 0'
            }}
          />
        )}

        {element.type === 'container' && (
          <div 
            style={{ 
              backgroundColor: element.bgColor, 
              padding: `${element.padding}px`,
              borderRadius: `${element.borderRadius}px`,
              border: '2px dashed #ccc',
              margin: '10px 0',
              minHeight: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#666'
            }}
          >
            Container - Drop elements here
          </div>
        )}

        {element.type === 'flexbox' && (
          <div 
            style={{ 
              display: 'flex',
              flexDirection: element.direction,
              justifyContent: element.justify,
              alignItems: element.align,
              gap: '10px',
              padding: '20px',
              border: '2px dashed #007bff',
              borderRadius: '8px',
              margin: '10px 0',
              minHeight: '100px'
            }}
          >
            <div style={{ background: '#e9ecef', padding: '10px', borderRadius: '4px' }}>Flex Item 1</div>
            <div style={{ background: '#e9ecef', padding: '10px', borderRadius: '4px' }}>Flex Item 2</div>
            <div style={{ background: '#e9ecef', padding: '10px', borderRadius: '4px' }}>Flex Item 3</div>
          </div>
        )}

        {element.type === 'grid' && (
          <div 
            style={{ 
              display: 'grid',
              gridTemplateColumns: `repeat(${element.columns}, 1fr)`,
              gap: `${element.gap}px`,
              padding: '20px',
              border: '2px dashed #28a745',
              borderRadius: '8px',
              margin: '10px 0'
            }}
          >
            {element.items.map((item: string, idx: number) => (
              <div key={idx} style={{ background: '#e9ecef', padding: '15px', borderRadius: '4px', textAlign: 'center' }}>
                {item}
              </div>
            ))}
          </div>
        )}

        {element.type === 'card' && (
          <div 
            style={{ 
              backgroundColor: element.bgColor,
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              margin: '10px 0',
              border: '1px solid #e9ecef'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{element.title}</h3>
            <p style={{ margin: 0, color: '#666' }}>{element.content}</p>
          </div>
        )}

        {element.type === 'navbar' && (
          <nav 
            style={{ 
              backgroundColor: element.bgColor,
              padding: '15px 20px',
              borderRadius: '8px',
              margin: '10px 0'
            }}
          >
            <div style={{ display: 'flex', gap: '20px' }}>
              {element.items.map((item: string, idx: number) => (
                <a key={idx} href="#" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}
        
        {/* Interactive Elements */}
        {element.type === 'button' && (
          <button 
            style={{ 
              backgroundColor: element.bgColor, 
              color: element.textColor, 
              fontSize: `${element.fontSize}px`,
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              margin: '10px 0'
            }}
            onClick={(e) => {
              e.stopPropagation()
              if (element.action === 'alert') {
                alert('Button clicked! Great job! 🎉')
              }
            }}
          >
            {element.text}
          </button>
        )}

        {element.type === 'counter' && (
          <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center', margin: '10px 0' }}>
            <h3 style={{ color: element.color, margin: '0 0 15px 0' }}>Count: {counters[element.id] || element.initialValue}</h3>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setCounters(prev => ({ ...prev, [element.id]: (prev[element.id] || element.initialValue) - element.step }))
                }}
                style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
              >
                -
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  setCounters(prev => ({ ...prev, [element.id]: (prev[element.id] || element.initialValue) + element.step }))
                }}
                style={{ padding: '8px 16px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
              >
                +
              </button>
            </div>
          </div>
        )}

        {element.type === 'toggle' && (
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={toggles[element.id] || element.initialState}
                onChange={(e) => {
                  e.stopPropagation()
                  setToggles(prev => ({ ...prev, [element.id]: !prev[element.id] }))
                }}
                style={{ transform: 'scale(1.5)' }}
              />
              <span>{element.label}</span>
            </label>
          </div>
        )}

        {element.type === 'slider' && (
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              {element.label}: {sliders[element.id] || element.value}
            </label>
            <input 
              type="range"
              min={element.min}
              max={element.max}
              value={sliders[element.id] || element.value}
              onChange={(e) => {
                e.stopPropagation()
                setSliders(prev => ({ ...prev, [element.id]: parseInt(e.target.value) }))
              }}
              style={{ width: '100%' }}
            />
          </div>
        )}

        {element.type === 'tabs' && (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #ddd' }}>
              {element.tabs.map((tab: any, idx: number) => (
                <button 
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveTab(prev => ({ ...prev, [element.id]: idx }))
                  }}
                  style={{ 
                    padding: '10px 20px', 
                    border: 'none', 
                    background: (activeTab[element.id] || 0) === idx ? '#007bff' : '#f8f9fa',
                    color: (activeTab[element.id] || 0) === idx ? 'white' : '#333',
                    cursor: 'pointer'
                  }}
                >
                  {tab.title}
                </button>
              ))}
            </div>
            <div style={{ padding: '20px' }}>
              {element.tabs[activeTab[element.id] || 0]?.content}
            </div>
          </div>
        )}

        {element.type === 'progress' && (
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>Progress: {element.value}%</div>
            <div style={{ width: '100%', height: '20px', background: '#e9ecef', borderRadius: '10px', overflow: 'hidden' }}>
              <div 
                style={{ 
                  width: `${element.value}%`, 
                  height: '100%', 
                  background: element.color,
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <main className="builder-area">
      <div className="section-header">👁️ Visual Builder</div>
      <div 
        className="canvas"
        style={{
          minHeight: '400px',
          padding: '20px',
          backgroundColor: '#ffffff',
          border: selectedElement?.id === 'root' ? '3px solid #51cf66' : '2px dashed transparent',
          borderRadius: '8px',
          transition: 'all 0.3s ease',
          ...rootStyles
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onSelectElement({ id: 'root', type: 'root', styles: rootStyles })
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          e.currentTarget.style.borderColor = '#28a745'
        }}
        onDragLeave={(e) => {
          e.currentTarget.style.borderColor = selectedElement?.id === 'root' ? '#51cf66' : 'transparent'
        }}
        onDrop={(e) => {
          e.preventDefault()
          e.currentTarget.style.borderColor = selectedElement?.id === 'root' ? '#51cf66' : 'transparent'
          
          const elementData = e.dataTransfer.getData('application/json')
          if (elementData) {
            const newElement = JSON.parse(elementData)
            addElement(newElement.type, newElement)
          }
        }}
      >
        {elements.length === 0 ? (
          <div className="welcome-message">
            <h2>👋 Start Building!</h2>
            <p>Drag elements from the sidebar or click to style this root container</p>
            <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '8px', border: '2px dashed #667eea' }}>
              <p style={{ margin: 0, color: '#667eea' }}>✨ Root Container - Style me with CSS properties!</p>
            </div>
          </div>
        ) : (
          elements.map(renderElement)
        )}
      </div>
    </main>
  )
}
