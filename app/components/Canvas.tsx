import React, { useState, useEffect } from 'react';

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
  const [timers, setTimers] = useState<{[key: number]: number}>({});
  const [timerActive, setTimerActive] = useState<{[key: number]: boolean}>({});
  const [showModal, setShowModal] = useState<{[key: number]: boolean}>({});
  const [carouselIndex, setCarouselIndex] = useState<{[key: number]: number}>({});

  useEffect(() => {
    const intervals: {[key: number]: ReturnType<typeof setInterval>} = {};
    Object.entries(timerActive).forEach(([id, active]) => {
      if (active) {
        intervals[Number(id)] = setInterval(() => {
          setTimers(prev => {
            const current = prev[Number(id)] ?? 0;
            if (current <= 0) {
              setTimerActive(a => ({ ...a, [Number(id)]: false }));
              return prev;
            }
            return { ...prev, [Number(id)]: current - 1 };
          });
        }, 1000);
      }
    });
    return () => Object.values(intervals).forEach(clearInterval);
  }, [timerActive]);

  const renderChild = (child: any, parentId: number, idx: number) => {
    const isSel = selectedElement?.id === child.id
    return (
      <div
        key={child.id ?? idx}
        onClick={(e) => { e.stopPropagation(); onSelectElement({ ...child, parentId, childIndex: idx }) }}
        style={{
          position: 'relative',
          cursor: 'pointer',
          outline: isSel ? '2px solid #10b981' : '1px dashed transparent',
          outlineOffset: '2px',
          borderRadius: '4px',
          ...child.styles
        }}
      >
        {isSel && <div style={{ position: 'absolute', top: -18, left: 0, background: '#10b981', color: 'white', fontSize: '10px', fontWeight: 700, padding: '1px 6px', borderRadius: '3px', zIndex: 10, whiteSpace: 'nowrap' }}>✓ {child.type}</div>}
        {child.type === 'heading' && React.createElement(child.tag || 'h3', { style: { margin: 0 } }, child.text)}
        {child.type === 'paragraph' && <p style={{ margin: 0 }}>{child.text}</p>}
        {child.type === 'button' && <button style={{ padding: '8px 16px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', background: '#6366f1', color: 'white' }} onClick={(e) => e.stopPropagation()}>{child.text}</button>}
        {child.type === 'image' && <img src={child.url} alt={child.alt || ''} style={{ maxWidth: '100%', display: 'block' }} />}
        {child.type === 'link' && <a href={child.url} style={{ textDecoration: 'underline' }} onClick={(e) => e.preventDefault()}>{child.text}</a>}
        {child.type === 'input' && <input type="text" placeholder={child.placeholder || 'Input...'} style={{ width: '100%', padding: '7px 10px', border: '1.5px solid #d1d5db', borderRadius: '6px' }} />}
        {child.type === 'textarea' && <textarea placeholder={child.placeholder || 'Textarea...'} rows={3} style={{ width: '100%', padding: '7px 10px', border: '1.5px solid #d1d5db', borderRadius: '6px', resize: 'vertical' }} />}
        {child.type === 'select' && <select style={{ width: '100%', padding: '7px 10px', border: '1.5px solid #d1d5db', borderRadius: '6px' }}>{(child.options || []).map((o: string, i: number) => <option key={i}>{o}</option>)}</select>}
        {child.type === 'list' && (child.listType === 'ordered' ? <ol style={{ paddingLeft: '20px', margin: 0 }}>{(child.items || []).map((it: string, i: number) => <li key={i}>{it}</li>)}</ol> : <ul style={{ paddingLeft: '20px', margin: 0 }}>{(child.items || []).map((it: string, i: number) => <li key={i}>{it}</li>)}</ul>)}
        {child.type === 'colorbox' && <div style={{ background: child.bgColor || '#667eea', height: `${child.height || 80}px`, borderRadius: '6px' }} />}
        {child.type === 'card' && <div style={{ background: child.bgColor || '#fff', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}><h4 style={{ margin: '0 0 6px 0' }}>{child.title || 'Card'}</h4><p style={{ margin: 0, color: '#666' }}>{child.content || ''}</p></div>}
        {child.type === 'progress' && <div style={{ background: '#e9ecef', borderRadius: '10px', overflow: 'hidden', height: '18px' }}><div style={{ width: `${child.value || 50}%`, height: '100%', background: child.color || '#6366f1' }} /></div>}
      </div>
    )
  }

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
            style={{
              minHeight: '80px',
              border: '2px dashed #a5b4fc',
              borderRadius: '10px',
              padding: '16px',
              background: 'rgba(99,102,241,0.03)',
              position: 'relative',
              display: element.styles?.display || 'block',
              flexDirection: element.styles?.flexDirection,
              flexWrap: element.styles?.flexWrap,
              justifyContent: element.styles?.justifyContent,
              alignItems: element.styles?.alignItems,
              gap: element.styles?.gap,
              gridTemplateColumns: element.styles?.gridTemplateColumns || (element.styles?.display === 'grid' ? `repeat(${element.styles?.gridColumns || 2}, 1fr)` : undefined),
              gridGap: element.styles?.gridGap || element.styles?.gap,
              ...element.styles
            }}
            onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.background = 'rgba(16,185,129,0.05)' }}
            onDragLeave={(e) => { e.currentTarget.style.borderColor = '#a5b4fc'; e.currentTarget.style.background = 'rgba(99,102,241,0.03)' }}
            onDrop={(e) => {
              e.preventDefault(); e.stopPropagation()
              e.currentTarget.style.borderColor = '#a5b4fc'; e.currentTarget.style.background = 'rgba(99,102,241,0.03)'
              const data = e.dataTransfer.getData('application/json')
              if (data) onAddElementToContainer(element.id, JSON.parse(data))
            }}
          >
            <div style={{ position: 'absolute', top: 4, left: 8, fontSize: '10px', color: '#a5b4fc', fontWeight: 700, letterSpacing: '0.5px', pointerEvents: 'none' }}>
              DIV • {element.styles?.display || 'block'}{element.styles?.display === 'flex' ? ` • ${element.styles?.flexDirection || 'row'}` : ''}{element.styles?.display === 'grid' ? ` • ${element.styles?.gridTemplateColumns || 'auto'}` : ''}
            </div>
            {(element.children || []).length > 0
              ? (element.children || []).map((child: any, idx: number) => renderChild(child, element.id, idx))
              : <div style={{ textAlign: 'center', color: '#c7d2fe', padding: '24px', fontSize: '13px', pointerEvents: 'none' }}>📦 Drop elements here</div>
            }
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
          <div style={{ margin: '10px 0', ...element.styles }}>
            {element.listType === 'ordered' ? (
              <ol style={{ paddingLeft: '20px' }}>
                {(element.items || []).map((item: string, idx: number) => <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>)}
              </ol>
            ) : (
              <ul style={{ paddingLeft: '20px' }}>
                {(element.items || []).map((item: string, idx: number) => <li key={idx} style={{ marginBottom: '4px' }}>{item}</li>)}
              </ul>
            )}
          </div>
        )}

        {element.type === 'form' && (
          <form style={{ padding: '20px', border: '1px solid #e2e8f0', borderRadius: '10px', margin: '10px 0', background: '#fafafa', ...element.styles }}
            onSubmit={(e) => e.preventDefault()}>
            {(element.fields || []).map((field: any, idx: number) => (
              <div key={idx} style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 600, fontSize: '13px', color: '#374151' }}>{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea placeholder={field.placeholder} rows={3}
                    style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #d1d5db', borderRadius: '6px', fontSize: '14px', resize: 'vertical' }} />
                ) : (
                  <input type={field.type} placeholder={field.placeholder}
                    style={{ width: '100%', padding: '8px 10px', border: '1.5px solid #d1d5db', borderRadius: '6px', fontSize: '14px' }} />
                )}
              </div>
            ))}
            {(element.fields || []).length === 0 && (
              <p style={{ color: '#9ca3af', fontSize: '13px', textAlign: 'center' }}>Add fields from the Properties panel</p>
            )}
            <button type="submit" style={{ background: '#6366f1', color: 'white', padding: '10px 22px', border: 'none', borderRadius: '7px', fontWeight: 700, cursor: 'pointer', fontSize: '14px' }}>Submit</button>
          </form>
        )}

        {element.type === 'input' && (
          <div style={{ margin: '10px 0' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{element.label || 'Input'}</label>
            <input
              type="text"
              placeholder={element.placeholder || 'Enter text...'}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
        )}

        {element.type === 'textarea' && (
          <div style={{ margin: '10px 0' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{element.label || 'Textarea'}</label>
            <textarea
              placeholder={element.placeholder || 'Enter message...'}
              rows={4}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
            />
          </div>
        )}

        {element.type === 'select' && (
          <div style={{ margin: '10px 0' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{element.label || 'Select'}</label>
            <select style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}>
              {(element.options || ['Option 1', 'Option 2', 'Option 3']).map((opt: string, i: number) => (
                <option key={i}>{opt}</option>
              ))}
            </select>
          </div>
        )}

        {element.type === 'table' && (
          <div style={{ overflowX: 'auto', margin: '10px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', ...element.styles }}>
              <thead>
                <tr style={{ background: '#6366f1' }}>
                  {(element.headers || []).map((header: string, idx: number) => (
                    <th key={idx} style={{ padding: '10px 14px', color: 'white', fontWeight: 700, textAlign: 'left', whiteSpace: 'nowrap' }}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(element.rows || []).map((row: string[], rowIdx: number) => (
                  <tr key={rowIdx} style={{ background: rowIdx % 2 === 0 ? '#f8fafc' : 'white' }}>
                    {row.map((cell: string, cellIdx: number) => (
                      <td key={cellIdx} style={{ padding: '9px 14px', borderBottom: '1px solid #e2e8f0' }}>{cell}</td>
                    ))}
                  </tr>
                ))}
                {(element.rows || []).length === 0 && (
                  <tr><td colSpan={(element.headers || []).length || 1} style={{ padding: '20px', textAlign: 'center', color: '#9ca3af', fontSize: '13px' }}>Add rows from the Properties panel</td></tr>
                )}
              </tbody>
            </table>
          </div>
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

        {element.type === 'modal' && (
          <div style={{ margin: '10px 0' }}>
            <button
              onClick={(e) => { e.stopPropagation(); setShowModal(prev => ({ ...prev, [element.id]: true })); }}
              style={{ padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
            >
              {element.triggerText || 'Open Modal'}
            </button>
            {showModal[element.id] && (
              <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}
                onClick={(e) => { e.stopPropagation(); setShowModal(prev => ({ ...prev, [element.id]: false })); }}
              >
                <div style={{ background: 'white', padding: '30px', borderRadius: '12px', maxWidth: '400px', width: '90%' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <h3 style={{ margin: '0 0 10px 0' }}>{element.title || 'Modal Title'}</h3>
                  <p style={{ color: '#666', margin: '0 0 20px 0' }}>{element.content || 'Modal content goes here.'}</p>
                  <button onClick={(e) => { e.stopPropagation(); setShowModal(prev => ({ ...prev, [element.id]: false })); }}
                    style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  >Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {element.type === 'tooltip' && (
          <div style={{ position: 'relative', display: 'inline-block', margin: '10px 0' }}>
            <span
              style={{ background: '#667eea', color: 'white', padding: '8px 16px', borderRadius: '6px', cursor: 'default' }}
              title={element.text || 'Tooltip text'}
            >
              {element.label || 'Hover me'} 💬
            </span>
            <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>↑ Hover to see tooltip</div>
          </div>
        )}

        {element.type === 'carousel' && (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', margin: '10px 0' }}>
            <div style={{ position: 'relative', background: '#f0f0f0', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#555' }}>
                {(element.images || ['Slide 1', 'Slide 2', 'Slide 3'])[carouselIndex[element.id] || 0]}
              </div>
              <button onClick={(e) => { e.stopPropagation(); setCarouselIndex(prev => ({ ...prev, [element.id]: Math.max(0, (prev[element.id] || 0) - 1) })); }}
                style={{ position: 'absolute', left: '10px', background: 'rgba(0,0,0,0.4)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '16px' }}
              >‹</button>
              <button onClick={(e) => { e.stopPropagation(); setCarouselIndex(prev => ({ ...prev, [element.id]: Math.min((element.images?.length || 3) - 1, (prev[element.id] || 0) + 1) })); }}
                style={{ position: 'absolute', right: '10px', background: 'rgba(0,0,0,0.4)', color: 'white', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '16px' }}
              >›</button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', padding: '10px' }}>
              {(element.images || ['Slide 1', 'Slide 2', 'Slide 3']).map((_: any, i: number) => (
                <div key={i} onClick={(e) => { e.stopPropagation(); setCarouselIndex(prev => ({ ...prev, [element.id]: i })); }}
                  style={{ width: '10px', height: '10px', borderRadius: '50%', background: (carouselIndex[element.id] || 0) === i ? '#667eea' : '#ccc', cursor: 'pointer' }}
                />
              ))}
            </div>
          </div>
        )}

        {element.type === 'accordion' && (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', margin: '10px 0' }}>
            {(element.items || [{ title: 'Section 1', content: 'Content 1' }]).map((item: any, idx: number) => (
              <div key={idx}>
                <div
                  onClick={(e) => { e.stopPropagation(); setOpenAccordion(prev => ({ ...prev, [element.id]: prev[element.id] === idx ? -1 : idx })); }}
                  style={{ padding: '12px 16px', background: openAccordion[element.id] === idx ? '#667eea' : '#f8f9fa', color: openAccordion[element.id] === idx ? 'white' : '#333', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}
                >
                  {item.title} <span>{openAccordion[element.id] === idx ? '▲' : '▼'}</span>
                </div>
                {openAccordion[element.id] === idx && (
                  <div style={{ padding: '12px 16px', background: 'white', borderBottom: '1px solid #ddd' }}>{item.content}</div>
                )}
              </div>
            ))}
          </div>
        )}

        {element.type === 'calendar' && (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', margin: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong>{new Date(element.year || new Date().getFullYear(), element.month ?? new Date().getMonth()).toLocaleString('default', { month: 'long', year: 'numeric' })}</strong>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center' }}>
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} style={{ fontWeight: 'bold', fontSize: '12px', color: '#667eea' }}>{d}</div>)}
              {Array.from({ length: new Date(element.year || new Date().getFullYear(), (element.month ?? new Date().getMonth())).getDay() }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: new Date(element.year || new Date().getFullYear(), (element.month ?? new Date().getMonth()) + 1, 0).getDate() }).map((_, i) => (
                <div key={i} style={{ padding: '4px', borderRadius: '4px', fontSize: '13px', background: i + 1 === new Date().getDate() ? '#667eea' : 'transparent', color: i + 1 === new Date().getDate() ? 'white' : '#333', cursor: 'pointer' }}>{i + 1}</div>
              ))}
            </div>
          </div>
        )}

        {element.type === 'chart' && (
          <div style={{ padding: '16px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px', justifyContent: 'center' }}>
              {(element.data || [10, 20, 30, 40]).map((val: number, i: number) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: '#666' }}>{val}</span>
                  <div style={{ width: '30px', height: `${(val / Math.max(...(element.data || [40]))) * 100}px`, background: ['#667eea','#51cf66','#ffd43b','#ff6b6b'][i % 4], borderRadius: '4px 4px 0 0' }} />
                  <span style={{ fontSize: '11px', color: '#666' }}>{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {element.type === 'js-onclick' && (
          <div style={{ padding: '15px', border: '2px dashed #ffd43b', borderRadius: '8px', margin: '10px 0', background: '#fffbeb' }}>
            <div style={{ fontSize: '12px', color: '#92400e', marginBottom: '8px', fontWeight: 'bold' }}>⚡ Click Event</div>
            <button
              onClick={(e) => { e.stopPropagation(); alert(element.message || 'Button clicked! 🎉'); }}
              style={{ padding: '10px 20px', background: '#ffd43b', color: '#333', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              {element.label || 'Click Me!'}
            </button>
          </div>
        )}

        {element.type === 'js-timer' && (
          <div style={{ padding: '15px', border: '2px dashed #51cf66', borderRadius: '8px', margin: '10px 0', background: '#f0fff4', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#276749', marginBottom: '8px', fontWeight: 'bold' }}>⏰ Timer</div>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#276749', marginBottom: '10px' }}>
              {timers[element.id] ?? element.duration ?? 10}s
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              <button onClick={(e) => { e.stopPropagation(); setTimers(prev => ({ ...prev, [element.id]: element.duration ?? 10 })); setTimerActive(prev => ({ ...prev, [element.id]: true })); }}
                style={{ padding: '8px 16px', background: '#51cf66', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >▶ Start</button>
              <button onClick={(e) => { e.stopPropagation(); setTimerActive(prev => ({ ...prev, [element.id]: false })); setTimers(prev => ({ ...prev, [element.id]: element.duration ?? 10 })); }}
                style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >↺ Reset</button>
            </div>
          </div>
        )}

        {element.type === 'js-animation' && (
          <div style={{ padding: '15px', border: '2px dashed #cc5de8', borderRadius: '8px', margin: '10px 0', background: '#fdf4ff', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', color: '#6b21a8', marginBottom: '8px', fontWeight: 'bold' }}>🎬 Animation: {element.type}</div>
            <div
              style={{ display: 'inline-block', padding: '16px 32px', background: '#cc5de8', color: 'white', borderRadius: '8px', fontWeight: 'bold',
                animation: `${element.animationType || 'fadeIn'} ${element.duration || '1s'} ease infinite alternate` }}
            >
              Animated Box ✨
            </div>
            <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes slideIn{from{transform:translateX(-30px);opacity:0}to{transform:translateX(0);opacity:1}} @keyframes bounce{from{transform:translateY(0)}to{transform:translateY(-15px)}}`}</style>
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
      <div className="section-header">🖼️ Canvas — drag elements from the sidebar</div>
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
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎨</div>
            <h2>Start Building!</h2>
            <p>Drag elements from the sidebar or click any component to add it</p>
            <div style={{ marginTop: '20px', padding: '14px 20px', background: 'rgba(99,102,241,0.08)', borderRadius: '10px', border: '2px dashed #a5b4fc', display: 'inline-block' }}>
              <p style={{ margin: 0, color: '#6366f1', fontSize: '0.9em', fontWeight: 600 }}>✨ Click the canvas background to style the root container</p>
            </div>
          </div>
        ) : (
          elements.map(renderElement)
        )}
      </div>
    </main>
  )
}
