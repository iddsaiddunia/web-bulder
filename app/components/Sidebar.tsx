import React, { useState } from 'react';

interface SidebarProps {
  onAddElement: (type: string, properties: any) => void
  onClear: () => void
  onSave: () => void
}

export default function Sidebar({ onAddElement, onClear, onSave }: SidebarProps) {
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
        { type: 'table', icon: '📊', name: 'Table', props: { headers: ['Name', 'Age'], rows: [['John', '25'], ['Jane', '30']], styles: {} } },
        { type: 'form', icon: '📝', name: 'Form', props: { method: 'POST', action: '/submit', styles: {} } }
      ]
    },
    css: {
      title: '🎨 CSS Properties',
      elements: [
        { type: 'style-background', icon: '🎨', name: 'Background', props: { property: 'background', value: '#f0f0f0' } },
        { type: 'style-color', icon: '🌈', name: 'Text Color', props: { property: 'color', value: '#333333' } },
        { type: 'style-font', icon: '🔤', name: 'Font Size', props: { property: 'fontSize', value: '16px' } },
        { type: 'style-padding', icon: '📏', name: 'Padding', props: { property: 'padding', value: '20px' } },
        { type: 'style-margin', icon: '📐', name: 'Margin', props: { property: 'margin', value: '10px' } },
        { type: 'style-border', icon: '🔲', name: 'Border', props: { property: 'border', value: '1px solid #ccc' } },
        { type: 'style-width', icon: '↔️', name: 'Width', props: { property: 'width', value: '100%' } },
        { type: 'style-height', icon: '↕️', name: 'Height', props: { property: 'height', value: '200px' } },
        { type: 'style-display', icon: '📱', name: 'Display', props: { property: 'display', value: 'flex' } },
        { type: 'style-position', icon: '📍', name: 'Position', props: { property: 'position', value: 'relative' } },
        { type: 'style-flexbox', icon: '📐', name: 'Flexbox', props: { property: 'flexDirection', value: 'row' } },
        { type: 'style-grid', icon: '⚏', name: 'Grid', props: { property: 'display', value: 'grid' } }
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
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('application/json', JSON.stringify({
                type: element.type,
                ...element.props
              }))
            }}
            onClick={() => onAddElement(element.type, element.props)}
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
