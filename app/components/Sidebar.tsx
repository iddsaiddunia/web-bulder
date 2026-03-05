import React, { useState } from 'react';

interface SidebarProps {
  onAddElement: (type: string, properties: any) => void
  onClear: () => void
  onSave: () => void
  onSelectCSSProperty?: (property: string, defaultValue: string) => void
}

export default function Sidebar({ onAddElement, onClear, onSave, onSelectCSSProperty }: SidebarProps) {
  const [activeCategory, setActiveCategory] = useState('html');

  const elementCategories = {
    html: {
      title: '🏗️ HTML Elements',
      elements: [
        { type: 'div', icon: '📦', name: 'Div Container', props: { className: 'container', children: [], styles: {} } },
        { type: 'heading', icon: '📝', name: 'Heading', props: { text: 'My Heading', tag: 'h1', styles: {} } },
        { type: 'paragraph', icon: '📄', name: 'Paragraph', props: { text: 'This is my paragraph text!', styles: {} } },
        { type: 'link', icon: '🔗', name: 'Link', props: { text: 'Click Here', url: '#', styles: {} } },
        { type: 'image', icon: '🖼️', name: 'Image', props: { url: 'https://via.placeholder.com/300x200', alt: 'Sample Image', styles: {} } },
        { type: 'button', icon: '🔘', name: 'Button', props: { text: 'Click Me!', styles: {} } },
        { type: 'input', icon: '⌨️', name: 'Input', props: { type: 'text', placeholder: 'Enter text...', styles: {} } },
        { type: 'textarea', icon: '📝', name: 'Textarea', props: { placeholder: 'Enter message...', styles: {} } },
        { type: 'select', icon: '📋', name: 'Select', props: { options: ['Option 1', 'Option 2', 'Option 3'], styles: {} } },
        { type: 'list', icon: '📋', name: 'List', props: { items: ['Item 1', 'Item 2', 'Item 3'], type: 'ul', styles: {} } },
        { type: 'table', icon: '📊', name: 'Table', props: { headers: ['Name', 'Age', 'City'], rows: [['Alice', '25', 'Dar es Salaam'], ['Bob', '30', 'Arusha']], styles: {} } },
        { type: 'form', icon: '📝', name: 'Form', props: { fields: [{ label: 'Name', type: 'text', placeholder: 'Enter name...' }, { label: 'Email', type: 'email', placeholder: 'Enter email...' }], styles: {} } }
      ]
    },
    css: {
      title: '🎨 CSS Properties',
      elements: [
        { type: 'css-prop', icon: '🎨', name: 'Background Color', props: { cssProperty: 'backgroundColor', defaultValue: '#ffffff' } },
        { type: 'css-prop', icon: '🌈', name: 'Text Color', props: { cssProperty: 'color', defaultValue: '#000000' } },
        { type: 'css-prop', icon: '🔤', name: 'Font Size', props: { cssProperty: 'fontSize', defaultValue: '16px' } },
        { type: 'css-prop', icon: '📏', name: 'Padding', props: { cssProperty: 'padding', defaultValue: '10px' } },
        { type: 'css-prop', icon: '📐', name: 'Margin', props: { cssProperty: 'margin', defaultValue: '10px' } },
        { type: 'css-prop', icon: '↔️', name: 'Width', props: { cssProperty: 'width', defaultValue: '100px' } },
        { type: 'css-prop', icon: '↕️', name: 'Height', props: { cssProperty: 'height', defaultValue: '100px' } },
        { type: 'css-prop', icon: '🔲', name: 'Border', props: { cssProperty: 'border', defaultValue: '1px solid #000' } },
        { type: 'css-prop', icon: '⭕', name: 'Border Radius', props: { cssProperty: 'borderRadius', defaultValue: '8px' } },
        { type: 'css-prop', icon: '📱', name: 'Display', props: { cssProperty: 'display', defaultValue: 'block' } },
        { type: 'css-prop', icon: '📍', name: 'Position', props: { cssProperty: 'position', defaultValue: 'relative' } },
        { type: 'css-prop', icon: '🔠', name: 'Font Weight', props: { cssProperty: 'fontWeight', defaultValue: 'normal' } }
      ]
    },
    javascript: {
      title: '⚡ JavaScript',
      elements: [
        { type: 'js-onclick', icon: '👆', name: 'Click Event', props: { event: 'click', action: 'alert' } },
        { type: 'js-counter', icon: '🔢', name: 'Counter', props: { initialValue: 0, step: 1 } },
        { type: 'js-toggle', icon: '🔄', name: 'Toggle', props: { initialState: false } },
        { type: 'js-slider', icon: '🎚️', name: 'Slider', props: { min: 0, max: 100, value: 50 } },
        { type: 'js-timer', icon: '⏰', name: 'Timer', props: { duration: 10 } },
        { type: 'js-animation', icon: '🎬', name: 'Animation', props: { type: 'fadeIn', duration: '1s' } }
      ]
    },
    advanced: {
      title: '🚀 Advanced',
      elements: [
        { type: 'calendar', icon: '📅', name: 'Calendar', props: { month: new Date().getMonth(), year: new Date().getFullYear() } },
        { type: 'chart', icon: '📈', name: 'Chart', props: { type: 'bar', data: [10, 20, 30, 40] } },
        { type: 'modal', icon: '🪟', name: 'Modal', props: { title: 'Modal Title', content: 'Modal content' } },
        { type: 'carousel', icon: '🎠', name: 'Carousel', props: { images: ['image1.jpg', 'image2.jpg'] } },
        { type: 'tabs', icon: '📑', name: 'Tabs', props: { tabs: [{ title: 'Tab 1', content: 'Content 1' }] } },
        { type: 'accordion', icon: '🪗', name: 'Accordion', props: { items: [{ title: 'Section 1', content: 'Content 1' }] } },
        { type: 'progress', icon: '📊', name: 'Progress Bar', props: { value: 75, max: 100 } },
        { type: 'tooltip', icon: '💬', name: 'Tooltip', props: { text: 'Tooltip text', position: 'top' } }
      ]
    }
  };

  return (
    <aside className="sidebar">
      <h2>🧩 Web Builder</h2>
      
      <div className="category-tabs">
        {Object.entries(elementCategories).map(([key, category]) => (
          <button
            key={key}
            className={`category-tab ${activeCategory === key ? 'active' : ''}`}
            onClick={() => setActiveCategory(key)}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="component-list">
        <h3>{elementCategories[activeCategory as keyof typeof elementCategories].title}</h3>
        {elementCategories[activeCategory as keyof typeof elementCategories].elements.map((element, index) => (
          <button 
            key={index}
            className="component-btn" 
            draggable={element.type !== 'css-prop'}
            onDragStart={(e) => {
              if (element.type !== 'css-prop') {
                e.dataTransfer.setData('application/json', JSON.stringify({
                  type: element.type,
                  ...element.props
                }))
              }
            }}
            onClick={() => {
              if (element.type === 'css-prop' && onSelectCSSProperty) {
                const p = element.props as any
                onSelectCSSProperty(p.cssProperty, p.defaultValue)
              } else {
                onAddElement(element.type, element.props)
              }
            }}
            title={`Add ${element.name}`}
          >
            <span className="btn-icon">{element.icon}</span>
            <span className="btn-text">{element.name}</span>
          </button>
        ))}
      </div>

      <div className="actions">
        <button className="action-btn clear" onClick={onClear}>🗑️ Clear All</button>
        <button className="action-btn save" onClick={onSave}>💾 Save Project</button>
      </div>
    </aside>
  )
}
