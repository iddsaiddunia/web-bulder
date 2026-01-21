interface PropertiesPanelProps {
  selectedElement: any
  onUpdateProperty: (id: number | string, property: string, value: any, childIndex?: number, childProperty?: string, childValue?: any) => void
  focusedProperty?: string | null
  onPropertyFocusChange?: (property: string | null) => void
}

export default function PropertiesPanel({ selectedElement, onUpdateProperty, focusedProperty, onPropertyFocusChange }: PropertiesPanelProps) {
  if (!selectedElement) {
    return (
      <div className="properties-panel">
        <div className="section-header">⚙️ Properties</div>
        <div className="properties-content">
          <p className="no-selection">Click an element to edit its properties</p>
        </div>
      </div>
    )
  }

  const update = (property: string, value: any) => {
    if (selectedElement.parentId && selectedElement.childIndex !== undefined) {
      // This is a child element
      if (property === 'styles') {
        onUpdateProperty(selectedElement.parentId, 'childStyles', value, selectedElement.childIndex)
      } else {
        onUpdateProperty(selectedElement.parentId, 'childProperty', value, selectedElement.childIndex, property, value)
      }
    } else {
      // This is a regular element
      onUpdateProperty(selectedElement.id, property, value)
    }
  }

  const updateArrayItem = (property: string, index: number, value: any) => {
    const newArray = [...selectedElement[property]]
    newArray[index] = value
    update(property, newArray)
  }

  const addArrayItem = (property: string, defaultValue: any) => {
    const newArray = [...(selectedElement[property] || []), defaultValue]
    update(property, newArray)
  }

  const removeArrayItem = (property: string, index: number) => {
    const newArray = selectedElement[property].filter((_: any, i: number) => i !== index)
    update(property, newArray)
  }

  const hasTextContent = ['heading', 'paragraph', 'button', 'link'].includes(selectedElement.type)
  const isContainer = ['div', 'root'].includes(selectedElement.type)
  const isImage = selectedElement.type === 'image'

  return (
    <div className="properties-panel">
      <div className="section-header">⚙️ Properties</div>
      <div className="properties-content">
        
        <div className="element-info">
          <h4>{selectedElement.type === 'root' ? '🏠 Root Container' : `📝 ${selectedElement.type}`}</h4>
          {selectedElement.id !== 'root' && (
            <small>Click properties below to style this element</small>
          )}
        </div>
        
        {/* HTML Elements */}
        {selectedElement.type === 'div' && (
          <>
            <div className="property-group">
              <label className="property-label">Class Name</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.className || ''}
                onChange={(e) => update('className', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Content</label>
              <textarea 
                className="property-input property-textarea"
                value={selectedElement.content || 'Container'}
                onChange={(e) => update('content', e.target.value)}
              />
            </div>
          </>
        )}

        {selectedElement.type === 'heading' && (
          <>
            <div className="property-group">
              <label className="property-label">Text</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.text}
                onChange={(e) => update('text', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Tag</label>
              <select 
                className="property-input"
                value={selectedElement.tag || 'h1'}
                onChange={(e) => update('tag', e.target.value)}
              >
                <option value="h1">H1</option>
                <option value="h2">H2</option>
                <option value="h3">H3</option>
                <option value="h4">H4</option>
                <option value="h5">H5</option>
                <option value="h6">H6</option>
              </select>
            </div>
          </>
        )}

        {selectedElement.type === 'paragraph' && (
          <>
            <div className="property-group">
              <label className="property-label">Text</label>
              <textarea 
                className="property-input property-textarea"
                value={selectedElement.text}
                onChange={(e) => update('text', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.color}
                onChange={(e) => update('color', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Font Size</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="12" 
                max="32" 
                value={selectedElement.fontSize}
                onChange={(e) => update('fontSize', e.target.value)}
              />
              <span className="range-value">{selectedElement.fontSize}px</span>
            </div>
          </>
        )}

        {selectedElement.type === 'link' && (
          <>
            <div className="property-group">
              <label className="property-label">Link Text</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.text}
                onChange={(e) => update('text', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">URL</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.url}
                onChange={(e) => update('url', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.color}
                onChange={(e) => update('color', e.target.value)}
              />
            </div>
          </>
        )}

        {selectedElement.type === 'image' && (
          <>
            <div className="property-group">
              <label className="property-label">Image URL</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.url}
                onChange={(e) => update('url', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Alt Text</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.alt || ''}
                onChange={(e) => update('alt', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Width (%)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="20" 
                max="100" 
                value={selectedElement.width}
                onChange={(e) => update('width', e.target.value)}
              />
              <span className="range-value">{selectedElement.width}%</span>
            </div>
          </>
        )}

        {selectedElement.type === 'list' && (
          <>
            <div className="property-group">
              <label className="property-label">List Type</label>
              <select 
                className="property-input"
                value={selectedElement.listType}
                onChange={(e) => update('listType', e.target.value)}
              >
                <option value="unordered">Unordered (•)</option>
                <option value="ordered">Ordered (1,2,3)</option>
              </select>
            </div>
            <div className="property-group">
              <label className="property-label">List Items</label>
              {selectedElement.items.map((item: string, index: number) => (
                <div key={index} className="array-item">
                  <input 
                    type="text" 
                    className="property-input" 
                    value={item}
                    onChange={(e) => updateArrayItem('items', index, e.target.value)}
                  />
                  <button 
                    className="remove-btn"
                    onClick={() => removeArrayItem('items', index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button 
                className="add-btn"
                onClick={() => addArrayItem('items', 'New Item')}
              >
                + Add Item
              </button>
            </div>
          </>
        )}

        {selectedElement.type === 'button' && (
          <>
            <div className="property-group">
              <label className="property-label">Button Text</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.text}
                onChange={(e) => update('text', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Background Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.bgColor}
                onChange={(e) => update('bgColor', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Text Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.textColor}
                onChange={(e) => update('textColor', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Font Size</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="12" 
                max="32" 
                value={selectedElement.fontSize}
                onChange={(e) => update('fontSize', e.target.value)}
              />
              <span className="range-value">{selectedElement.fontSize}px</span>
            </div>
          </>
        )}

        {/* CSS Layout Elements */}
        {selectedElement.type === 'colorbox' && (
          <>
            <div className="property-group">
              <label className="property-label">Background Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.bgColor}
                onChange={(e) => update('bgColor', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Height (px)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="50" 
                max="300" 
                value={selectedElement.height}
                onChange={(e) => update('height', e.target.value)}
              />
              <span className="range-value">{selectedElement.height}px</span>
            </div>
            <div className="property-group">
              <label className="property-label">Width (px)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="100" 
                max="500" 
                value={selectedElement.width || 200}
                onChange={(e) => update('width', e.target.value)}
              />
              <span className="range-value">{selectedElement.width || 200}px</span>
            </div>
          </>
        )}

        {selectedElement.type === 'container' && (
          <>
            <div className="property-group">
              <label className="property-label">Background Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.bgColor}
                onChange={(e) => update('bgColor', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Padding (px)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="10" 
                max="50" 
                value={selectedElement.padding}
                onChange={(e) => update('padding', e.target.value)}
              />
              <span className="range-value">{selectedElement.padding}px</span>
            </div>
            <div className="property-group">
              <label className="property-label">Border Radius (px)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="0" 
                max="20" 
                value={selectedElement.borderRadius}
                onChange={(e) => update('borderRadius', e.target.value)}
              />
              <span className="range-value">{selectedElement.borderRadius}px</span>
            </div>
          </>
        )}

        {selectedElement.type === 'flexbox' && (
          <>
            <div className="property-group">
              <label className="property-label">Direction</label>
              <select 
                className="property-input"
                value={selectedElement.direction}
                onChange={(e) => update('direction', e.target.value)}
              >
                <option value="row">Row</option>
                <option value="column">Column</option>
              </select>
            </div>
            <div className="property-group">
              <label className="property-label">Justify Content</label>
              <select 
                className="property-input"
                value={selectedElement.justify}
                onChange={(e) => update('justify', e.target.value)}
              >
                <option value="flex-start">Start</option>
                <option value="center">Center</option>
                <option value="flex-end">End</option>
                <option value="space-between">Space Between</option>
                <option value="space-around">Space Around</option>
              </select>
            </div>
            <div className="property-group">
              <label className="property-label">Align Items</label>
              <select 
                className="property-input"
                value={selectedElement.align}
                onChange={(e) => update('align', e.target.value)}
              >
                <option value="flex-start">Start</option>
                <option value="center">Center</option>
                <option value="flex-end">End</option>
                <option value="stretch">Stretch</option>
              </select>
            </div>
          </>
        )}

        {selectedElement.type === 'grid' && (
          <>
            <div className="property-group">
              <label className="property-label">Columns</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="1" 
                max="6" 
                value={selectedElement.columns}
                onChange={(e) => update('columns', e.target.value)}
              />
              <span className="range-value">{selectedElement.columns}</span>
            </div>
            <div className="property-group">
              <label className="property-label">Gap (px)</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="5" 
                max="50" 
                value={selectedElement.gap}
                onChange={(e) => update('gap', e.target.value)}
              />
              <span className="range-value">{selectedElement.gap}px</span>
            </div>
          </>
        )}

        {selectedElement.type === 'card' && (
          <>
            <div className="property-group">
              <label className="property-label">Title</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Content</label>
              <textarea 
                className="property-input property-textarea"
                value={selectedElement.content}
                onChange={(e) => update('content', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Background Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.bgColor}
                onChange={(e) => update('bgColor', e.target.value)}
              />
            </div>
          </>
        )}

        {/* Interactive Elements */}
        {selectedElement.type === 'counter' && (
          <>
            <div className="property-group">
              <label className="property-label">Initial Value</label>
              <input 
                type="number" 
                className="property-input" 
                value={selectedElement.initialValue}
                onChange={(e) => update('initialValue', parseInt(e.target.value))}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Step</label>
              <input 
                type="number" 
                className="property-input" 
                value={selectedElement.step}
                onChange={(e) => update('step', parseInt(e.target.value))}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.color}
                onChange={(e) => update('color', e.target.value)}
              />
            </div>
          </>
        )}

        {selectedElement.type === 'toggle' && (
          <>
            <div className="property-group">
              <label className="property-label">Label</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.label}
                onChange={(e) => update('label', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Initial State</label>
              <select 
                className="property-input"
                value={selectedElement.initialState.toString()}
                onChange={(e) => update('initialState', e.target.value === 'true')}
              >
                <option value="false">Off</option>
                <option value="true">On</option>
              </select>
            </div>
          </>
        )}

        {selectedElement.type === 'slider' && (
          <>
            <div className="property-group">
              <label className="property-label">Label</label>
              <input 
                type="text" 
                className="property-input" 
                value={selectedElement.label}
                onChange={(e) => update('label', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Min Value</label>
              <input 
                type="number" 
                className="property-input" 
                value={selectedElement.min}
                onChange={(e) => update('min', parseInt(e.target.value))}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Max Value</label>
              <input 
                type="number" 
                className="property-input" 
                value={selectedElement.max}
                onChange={(e) => update('max', parseInt(e.target.value))}
              />
            </div>
            <div className="property-group">
              <label className="property-label">Initial Value</label>
              <input 
                type="number" 
                className="property-input" 
                value={selectedElement.value}
                onChange={(e) => update('value', parseInt(e.target.value))}
              />
            </div>
          </>
        )}

        {selectedElement.type === 'progress' && (
          <>
            <div className="property-group">
              <label className="property-label">Value</label>
              <input 
                type="range" 
                className="property-input property-range" 
                min="0" 
                max="100" 
                value={selectedElement.value}
                onChange={(e) => update('value', parseInt(e.target.value))}
              />
              <span className="range-value">{selectedElement.value}%</span>
            </div>
            <div className="property-group">
              <label className="property-label">Color</label>
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.color}
                onChange={(e) => update('color', e.target.value)}
              />
            </div>
          </>
        )}

        {/* CSS Styling Section */}
        <div className="css-section">
          <h4>CSS Styles</h4>
          
          {/* Background Color - Available for all elements */}
          <div className={`property-group ${focusedProperty === 'backgroundColor' ? 'focused' : ''}`}>
            <label className="property-label">Background Color</label>
            <div className="color-input-wrapper">
              <input 
                type="color" 
                className="property-input property-color" 
                value={selectedElement.styles?.backgroundColor || '#ffffff'}
                onChange={(e) => {
                  const newStyles = { ...selectedElement.styles, backgroundColor: e.target.value }
                  update('styles', newStyles)
                }}
              />
              <span className="color-value">{selectedElement.styles?.backgroundColor || '#ffffff'}</span>
            </div>
          </div>

          {/* Text Color - Only for text elements */}
          {hasTextContent && (
            <div className={`property-group ${focusedProperty === 'color' ? 'focused' : ''}`}>
              <label className="property-label">Text Color</label>
              <div className="color-input-wrapper">
                <input 
                  type="color" 
                  className="property-input property-color" 
                  value={selectedElement.styles?.color || '#000000'}
                  onChange={(e) => {
                    const newStyles = { ...selectedElement.styles, color: e.target.value }
                    update('styles', newStyles)
                  }}
                />
                <span className="color-value">{selectedElement.styles?.color || '#000000'}</span>
              </div>
            </div>
          )}

          {/* Font Size - Only for text elements */}
          {hasTextContent && (
            <div className={`property-group ${focusedProperty === 'fontSize' ? 'focused' : ''}`}>
              <label className="property-label">Font Size</label>
              <div className="input-with-unit">
                <input 
                  type="number" 
                  className="property-input number-input" 
                  value={parseInt(selectedElement.styles?.fontSize) || 16}
                  onChange={(e) => {
                    const unit = selectedElement.styles?.fontSize?.replace(/\d+/, '') || 'px'
                    const newStyles = { ...selectedElement.styles, fontSize: e.target.value + unit }
                    update('styles', newStyles)
                  }}
                />
                <select 
                  className="unit-select"
                  value={selectedElement.styles?.fontSize?.replace(/\d+/, '') || 'px'}
                  onChange={(e) => {
                    const value = parseInt(selectedElement.styles?.fontSize) || 16
                    const newStyles = { ...selectedElement.styles, fontSize: value + e.target.value }
                    update('styles', newStyles)
                  }}
                >
                  <option value="px">px</option>
                  <option value="em">em</option>
                  <option value="rem">rem</option>
                  <option value="%">%</option>
                </select>
              </div>
            </div>
          )}

          {/* Padding */}
          <div className={`property-group ${focusedProperty === 'padding' ? 'focused' : ''}`}>
            <label className="property-label">Padding</label>
            <div className="input-with-unit">
              <input 
                type="number" 
                className="property-input number-input" 
                value={parseInt(selectedElement.styles?.padding) || 0}
                onChange={(e) => {
                  const unit = selectedElement.styles?.padding?.replace(/\d+/, '') || 'px'
                  const newStyles = { ...selectedElement.styles, padding: e.target.value + unit }
                  update('styles', newStyles)
                }}
              />
              <select 
                className="unit-select"
                value={selectedElement.styles?.padding?.replace(/\d+/, '') || 'px'}
                onChange={(e) => {
                  const value = parseInt(selectedElement.styles?.padding) || 0
                  const newStyles = { ...selectedElement.styles, padding: value + e.target.value }
                  update('styles', newStyles)
                }}
              >
                <option value="px">px</option>
                <option value="em">em</option>
                <option value="rem">rem</option>
                <option value="%">%</option>
              </select>
            </div>
          </div>

          {/* Margin */}
          <div className={`property-group ${focusedProperty === 'margin' ? 'focused' : ''}`}>
            <label className="property-label">Margin</label>
            <div className="input-with-unit">
              <input 
                type="number" 
                className="property-input number-input" 
                value={parseInt(selectedElement.styles?.margin) || 0}
                onChange={(e) => {
                  const unit = selectedElement.styles?.margin?.replace(/\d+/, '') || 'px'
                  const newStyles = { ...selectedElement.styles, margin: e.target.value + unit }
                  update('styles', newStyles)
                }}
              />
              <select 
                className="unit-select"
                value={selectedElement.styles?.margin?.replace(/\d+/, '') || 'px'}
                onChange={(e) => {
                  const value = parseInt(selectedElement.styles?.margin) || 0
                  const newStyles = { ...selectedElement.styles, margin: value + e.target.value }
                  update('styles', newStyles)
                }}
              >
                <option value="px">px</option>
                <option value="em">em</option>
                <option value="rem">rem</option>
                <option value="%">%</option>
              </select>
            </div>
          </div>

          {/* Width */}
          <div className={`property-group ${focusedProperty === 'width' ? 'focused' : ''}`}>
            <label className="property-label">Width</label>
            <div className="input-with-unit">
              <input 
                type="number" 
                className="property-input number-input" 
                value={parseInt(selectedElement.styles?.width) || ''}
                placeholder="auto"
                onChange={(e) => {
                  const unit = selectedElement.styles?.width?.replace(/\d+/, '') || 'px'
                  const newStyles = { ...selectedElement.styles, width: e.target.value ? e.target.value + unit : 'auto' }
                  update('styles', newStyles)
                }}
              />
              <select 
                className="unit-select"
                value={selectedElement.styles?.width?.replace(/\d+/, '') || 'px'}
                onChange={(e) => {
                  const value = parseInt(selectedElement.styles?.width) || 100
                  const newStyles = { ...selectedElement.styles, width: value + e.target.value }
                  update('styles', newStyles)
                }}
              >
                <option value="px">px</option>
                <option value="%">%</option>
                <option value="em">em</option>
                <option value="rem">rem</option>
                <option value="vw">vw</option>
              </select>
            </div>
          </div>

          {/* Height */}
          <div className={`property-group ${focusedProperty === 'height' ? 'focused' : ''}`}>
            <label className="property-label">Height</label>
            <div className="input-with-unit">
              <input 
                type="number" 
                className="property-input number-input" 
                value={parseInt(selectedElement.styles?.height) || ''}
                placeholder="auto"
                onChange={(e) => {
                  const unit = selectedElement.styles?.height?.replace(/\d+/, '') || 'px'
                  const newStyles = { ...selectedElement.styles, height: e.target.value ? e.target.value + unit : 'auto' }
                  update('styles', newStyles)
                }}
              />
              <select 
                className="unit-select"
                value={selectedElement.styles?.height?.replace(/\d+/, '') || 'px'}
                onChange={(e) => {
                  const value = parseInt(selectedElement.styles?.height) || 100
                  const newStyles = { ...selectedElement.styles, height: value + e.target.value }
                  update('styles', newStyles)
                }}
              >
                <option value="px">px</option>
                <option value="%">%</option>
                <option value="em">em</option>
                <option value="rem">rem</option>
                <option value="vh">vh</option>
              </select>
            </div>
          </div>
          {/* Layout Properties - Only for containers */}
          {isContainer && (
            <>
              <div className={`property-group ${focusedProperty === 'display' ? 'focused' : ''}`}>
                <label className="property-label">Display</label>
                <select 
                  className="property-input"
                  value={selectedElement.styles?.display || 'block'}
                  onChange={(e) => {
                    const newStyles = { ...selectedElement.styles, display: e.target.value }
                    update('styles', newStyles)
                  }}
                >
                  <option value="block">Block</option>
                  <option value="flex">Flex</option>
                  <option value="grid">Grid</option>
                  <option value="inline">Inline</option>
                  <option value="inline-block">Inline Block</option>
                </select>
              </div>
              
              {selectedElement.styles?.display === 'flex' && (
                <>
                  <div className="property-group">
                    <label className="property-label">Flex Direction</label>
                    <select 
                      className="property-input"
                      value={selectedElement.styles?.flexDirection || 'row'}
                      onChange={(e) => {
                        const newStyles = { ...selectedElement.styles, flexDirection: e.target.value }
                        update('styles', newStyles)
                      }}
                    >
                      <option value="row">Row</option>
                      <option value="column">Column</option>
                    </select>
                  </div>
                  <div className="property-group">
                    <label className="property-label">Justify Content</label>
                    <select 
                      className="property-input"
                      value={selectedElement.styles?.justifyContent || 'flex-start'}
                      onChange={(e) => {
                        const newStyles = { ...selectedElement.styles, justifyContent: e.target.value }
                        update('styles', newStyles)
                      }}
                    >
                      <option value="flex-start">Start</option>
                      <option value="center">Center</option>
                      <option value="flex-end">End</option>
                      <option value="space-between">Space Between</option>
                      <option value="space-around">Space Around</option>
                    </select>
                  </div>
                  <div className="property-group">
                    <label className="property-label">Align Items</label>
                    <select 
                      className="property-input"
                      value={selectedElement.styles?.alignItems || 'stretch'}
                      onChange={(e) => {
                        const newStyles = { ...selectedElement.styles, alignItems: e.target.value }
                        update('styles', newStyles)
                      }}
                    >
                      <option value="stretch">Stretch</option>
                      <option value="flex-start">Start</option>
                      <option value="center">Center</option>
                      <option value="flex-end">End</option>
                    </select>
                  </div>
                  <div className="property-group">
                    <label className="property-label">Gap</label>
                    <div className="input-with-unit">
                      <input 
                        type="number" 
                        className="property-input number-input" 
                        value={parseInt(selectedElement.styles?.gap) || 0}
                        onChange={(e) => {
                          const unit = selectedElement.styles?.gap?.replace(/\d+/, '') || 'px'
                          const newStyles = { ...selectedElement.styles, gap: e.target.value + unit }
                          update('styles', newStyles)
                        }}
                      />
                      <select 
                        className="unit-select"
                        value={selectedElement.styles?.gap?.replace(/\d+/, '') || 'px'}
                        onChange={(e) => {
                          const value = parseInt(selectedElement.styles?.gap) || 0
                          const newStyles = { ...selectedElement.styles, gap: value + e.target.value }
                          update('styles', newStyles)
                        }}
                      >
                        <option value="px">px</option>
                        <option value="em">em</option>
                        <option value="rem">rem</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>

      </div>

      <style jsx>{`
        .array-item {
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
          align-items: center;
        }

        .array-item input {
          flex: 1;
        }

        .remove-btn {
          background: #dc3545;
          color: white;
          border: none;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }

        .add-btn {
          background: #28a745;
          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          width: 100%;
          margin-top: 8px;
        }

        .add-btn:hover, .remove-btn:hover {
          opacity: 0.8;
        }

        .css-section {
          border-top: 2px solid #e9ecef;
          padding-top: 20px;
          margin-top: 20px;
        }

        .css-section h4 {
          color: #667eea;
          margin: 0 0 15px 0;
          font-size: 16px;
        }

        .element-info {
          background: #f8f9fa;
          padding: 10px;
          border-radius: 6px;
          margin-bottom: 15px;
        }

        .element-info h4 {
          margin: 0;
          color: #495057;
          font-size: 14px;
        }

        .input-with-unit {
          display: flex;
          gap: 5px;
        }

        .number-input {
          flex: 1;
        }

        .unit-select {
          width: 60px;
          padding: 8px 4px;
          border: 2px solid #ddd;
          border-radius: 6px;
          font-size: 12px;
        }

        .color-input-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .color-value {
          font-family: monospace;
          font-size: 12px;
          color: #666;
          background: #f8f9fa;
          padding: 4px 8px;
          border-radius: 4px;
          border: 1px solid #e9ecef;
        }

        .property-group:hover {
          background: #f8f9ff;
          border-radius: 6px;
          padding: 8px;
          margin: -8px;
          transition: all 0.2s ease;
        }

        .property-group.focused {
          background: linear-gradient(135deg, #fff3cd 0%, #fff9e6 100%);
          border-radius: 8px;
          padding: 12px;
          margin: -12px 0;
          border: 2px solid #ffc107;
          box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
          animation: pulse 2s ease-in-out;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        .property-input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
      `}</style>
    </div>
  )
}
