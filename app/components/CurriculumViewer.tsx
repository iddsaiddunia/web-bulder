import React, { useState, useEffect } from 'react';

interface CurriculumViewerProps {
  onStartPractice: (lesson: any) => void;
}

const CurriculumViewer: React.FC<CurriculumViewerProps> = ({ onStartPractice }) => {
  const [selectedModule, setSelectedModule] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [curriculum, setCurriculum] = useState<any>(null);

  useEffect(() => {
    fetch('/curriculum/web-dev-curriculum.json')
      .then(res => res.json())
      .then(data => setCurriculum(data.webDevelopmentCurriculum))
      .catch(err => console.error('Failed to load curriculum:', err));
  }, []);

  const getLessonContent = (lessonName: string) => {
    const lessonData: Record<string, any> = {
      // HTML Fundamentals
      'HTML Introduction and Structure': {
        theory: 'HTML (HyperText Markup Language) is the foundation of web development. It provides structure and meaning to web content using elements and tags.',
        example: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
    </header>
    <main>
        <p>This is my first paragraph with proper structure.</p>
    </main>
</body>
</html>`,
        practice: { title: 'HTML Structure Practice', task: 'Create a complete webpage structure with header, main content, and proper meta tags', elements: ['heading', 'paragraph'] }
      },
      'HTML Elements and Tags': {
        theory: 'HTML elements are building blocks that define content structure. Each element has opening and closing tags with specific purposes.',
        example: `<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Sub-subheading</h3>
<p>A paragraph with <strong>bold text</strong> and <em>italic text</em></p>
<blockquote>This is a quote</blockquote>
<code>console.log('Hello World');</code>`,
        practice: { title: 'HTML Elements Practice', task: 'Use different heading levels, text formatting, and semantic elements', elements: ['heading', 'paragraph', 'button'] }
      },
      'HTML Attributes': {
        theory: 'Attributes provide additional information about HTML elements. They are written inside the opening tag.',
        example: `<img src="image.jpg" alt="Description" width="300">
<a href="https://example.com" target="_blank">External Link</a>
<div class="container" id="main-content">
    <p title="Tooltip text">Hover over me</p>
</div>`,
        practice: { title: 'HTML Attributes Practice', task: 'Add images with proper attributes and create links', elements: ['image', 'button'] }
      },
      'HTML Links and Images': {
        theory: 'Links connect web pages together, while images add visual content. Both use attributes to define their behavior.',
        example: `<a href="page2.html">Internal Link</a>
<a href="mailto:email@example.com">Email Link</a>
<img src="photo.jpg" alt="My Photo" width="200" height="150">
<figure>
    <img src="diagram.png" alt="Process Diagram">
    <figcaption>Figure 1: Process Flow</figcaption>
</figure>`,
        practice: { title: 'Links and Images Practice', task: 'Create a photo gallery with captions and navigation links', elements: ['image', 'button', 'heading'] }
      },
      'HTML Forms and Input Types': {
        theory: 'Forms collect user input through various input types. They are essential for interactive websites.',
        example: `<form action="/submit" method="POST">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    
    <label for="email">Email:</label>
    <input type="email" id="email" name="email">
    
    <label for="message">Message:</label>
    <textarea id="message" name="message"></textarea>
    
    <button type="submit">Send</button>
</form>`,
        practice: { title: 'Forms Practice', task: 'Build a contact form with validation', elements: ['form', 'input', 'button'] }
      },
      
      // CSS Fundamentals
      'CSS Introduction and Syntax': {
        theory: 'CSS (Cascading Style Sheets) controls the visual presentation of HTML elements. It separates content from design.',
        example: `/* CSS Syntax */
selector {
    property: value;
}

h1 {
    color: #2c3e50;
    font-size: 2.5rem;
    text-align: center;
}

.highlight {
    background-color: #f39c12;
    padding: 10px;
}`,
        practice: { title: 'CSS Basics Practice', task: 'Style headings and paragraphs with colors, fonts, and spacing', elements: ['heading', 'paragraph', 'colorbox'] }
      },
      'CSS Selectors (Element, Class, ID)': {
        theory: 'CSS selectors target HTML elements for styling. Different selectors have different specificity levels.',
        example: `/* Element Selector */
p { color: blue; }

/* Class Selector */
.warning { color: red; }

/* ID Selector */
#header { background: navy; }

/* Descendant Selector */
.container p { margin: 20px; }`,
        practice: { title: 'CSS Selectors Practice', task: 'Apply different styles using various selector types', elements: ['heading', 'paragraph', 'colorbox'] }
      },
      'CSS Box Model': {
        theory: 'The CSS box model describes how elements are structured with content, padding, border, and margin.',
        example: `.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 2px solid #333;
    margin: 10px;
    background-color: #f0f0f0;
}

/* Box-sizing property */
.border-box {
    box-sizing: border-box;
}`,
        practice: { title: 'Box Model Practice', task: 'Create boxes with different padding, borders, and margins', elements: ['colorbox', 'container'] }
      },
      'CSS Flexbox Layout': {
        theory: 'Flexbox provides a flexible way to arrange elements in rows or columns with easy alignment and distribution.',
        example: `.flex-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.flex-item {
    flex: 1;
    padding: 20px;
    background: #e74c3c;
}`,
        practice: { title: 'Flexbox Practice', task: 'Create a flexible navigation bar and card layout', elements: ['container', 'button', 'colorbox'] }
      },
      
      // JavaScript Fundamentals
      'JavaScript Introduction and Syntax': {
        theory: 'JavaScript adds interactivity and dynamic behavior to web pages. It runs in the browser and can manipulate HTML and CSS.',
        example: `// Variables and Data Types
let name = 'John';
const age = 25;
var isStudent = true;

// Functions
function greetUser(userName) {
    return 'Hello, ' + userName + '!';
}

// Arrow Functions
const multiply = (a, b) => a * b;`,
        practice: { title: 'JavaScript Basics Practice', task: 'Create interactive buttons that change text and colors', elements: ['button', 'paragraph', 'colorbox'] }
      },
      'Variables and Data Types': {
        theory: 'JavaScript variables store data values. Different data types include strings, numbers, booleans, arrays, and objects.',
        example: `// Primitive Types
let message = 'Hello World';  // String
let count = 42;               // Number
let isActive = true;          // Boolean

// Complex Types
let colors = ['red', 'green', 'blue'];  // Array
let person = {                           // Object
    name: 'Alice',
    age: 30
};`,
        practice: { title: 'Variables Practice', task: 'Store and display different types of data', elements: ['paragraph', 'button'] }
      },
      'DOM Manipulation': {
        theory: 'The DOM (Document Object Model) allows JavaScript to interact with HTML elements, changing content and styles dynamically.',
        example: `// Selecting Elements
const heading = document.getElementById('title');
const buttons = document.querySelectorAll('.btn');

// Changing Content
heading.textContent = 'New Title';
heading.style.color = 'blue';

// Adding Event Listeners
button.addEventListener('click', function() {
    alert('Button clicked!');
});`,
        practice: { title: 'DOM Practice', task: 'Create buttons that change page content when clicked', elements: ['button', 'heading', 'paragraph'] }
      },
      'Event Handling': {
        theory: 'Events are actions that happen in the browser. JavaScript can respond to user interactions like clicks, key presses, and form submissions.',
        example: `// Click Events
document.getElementById('btn').onclick = function() {
    console.log('Button clicked!');
};

// Modern Event Listeners
button.addEventListener('click', handleClick);
button.addEventListener('mouseover', handleHover);

function handleClick(event) {
    event.target.style.backgroundColor = 'red';
}`,
        practice: { title: 'Events Practice', task: 'Build an interactive color picker and counter', elements: ['button', 'colorbox', 'paragraph'] }
      },
      
      // Frontend Frameworks
      'React.js Fundamentals': {
        theory: 'React is a JavaScript library for building user interfaces using components. It uses a virtual DOM for efficient updates.',
        example: `import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}`,
        practice: { title: 'React Practice', task: 'Build a component-based interactive application', elements: ['component', 'button', 'paragraph'] }
      },
      'Components and Props': {
        theory: 'React components are reusable pieces of UI. Props allow data to be passed from parent to child components.',
        example: `// Functional Component with Props
function Welcome({ name, age }) {
    return (
        <div>
            <h1>Hello, {name}!</h1>
            <p>You are {age} years old.</p>
        </div>
    );
}

// Using the Component
<Welcome name="Alice" age={25} />`,
        practice: { title: 'Components Practice', task: 'Create reusable card components with different props', elements: ['component', 'card', 'button'] }
      },
      
      // Backend Development
      'Node.js and Express.js': {
        theory: 'Node.js runs JavaScript on the server. Express.js is a web framework that simplifies building web applications and APIs.',
        example: `const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Hello World!' });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});`,
        practice: { title: 'Backend Practice', task: 'Build a simple API with multiple endpoints', elements: ['api', 'server', 'database'] }
      },
      'RESTful API Design': {
        theory: 'REST APIs use HTTP methods (GET, POST, PUT, DELETE) to perform operations on resources. They follow standard conventions.',
        example: `// RESTful Routes
app.get('/api/users', getAllUsers);        // GET all users
app.get('/api/users/:id', getUserById);    // GET user by ID
app.post('/api/users', createUser);        // CREATE new user
app.put('/api/users/:id', updateUser);     // UPDATE user
app.delete('/api/users/:id', deleteUser);  // DELETE user`,
        practice: { title: 'API Practice', task: 'Design and implement a complete REST API', elements: ['api', 'database', 'server'] }
      }
    };
    return lessonData[lessonName] || { 
      theory: 'This lesson content is being prepared. Check back soon for detailed explanations and examples!', 
      example: '// Code examples coming soon...', 
      practice: { title: lessonName, task: 'Practice with the web builder to reinforce your learning', elements: ['heading', 'paragraph'] } 
    };
  };

  return (
    <div className="curriculum-viewer">
      <h1>Web Development Curriculum</h1>
      
      {curriculum ? (
        <div className="curriculum-layout">
          <div className="modules-sidebar">
            <h2>Learning Modules</h2>
            <p className="curriculum-desc">{curriculum.description}</p>
            {curriculum.modules.map((module: any) => (
              <div key={module.id} className="module-item">
                <h3 
                  onClick={() => setSelectedModule(module)}
                  className={selectedModule?.id === module.id ? 'active' : ''}
                >
                  {module.title}
                </h3>
                <p className="module-desc">{module.description}</p>
                {selectedModule?.id === module.id && (
                  <ul className="lessons-list">
                    {module.lessons.map((lesson: string) => (
                      <li 
                        key={lesson}
                        onClick={() => setSelectedLesson(lesson)}
                        className={selectedLesson === lesson ? 'active' : ''}
                      >
                        {lesson}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="lesson-content">
            {selectedLesson ? (
              <div>
                <h2>{selectedLesson}</h2>
                
                <div className="theory-section">
                  <h3>📖 What You'll Learn</h3>
                  <p>{getLessonContent(selectedLesson).theory}</p>
                </div>

                {getLessonContent(selectedLesson).example && (
                  <div className="example-section">
                    <h3>💡 Example Code</h3>
                    <pre><code>{getLessonContent(selectedLesson).example}</code></pre>
                  </div>
                )}

                <div className="exercise-section">
                  <h3>🎯 Practice Time</h3>
                  <p>{getLessonContent(selectedLesson).practice.task}</p>
                  <button 
                    className="practice-btn"
                    onClick={() => onStartPractice(getLessonContent(selectedLesson).practice)}
                  >
                    🚀 Start Building
                  </button>
                </div>
              </div>
            ) : (
              <div className="welcome-message">
                <h2>🌟 {curriculum.title}</h2>
                <p>{curriculum.description}</p>
                <div className="stats">
                  <div className="stat">
                    <strong>{curriculum.modules.length}</strong>
                    <span>Modules</span>
                  </div>
                  <div className="stat">
                    <strong>{curriculum.modules.reduce((acc: number, mod: any) => acc + mod.lessons.length, 0)}</strong>
                    <span>Lessons</span>
                  </div>
                </div>
                <p>👈 Select a module to start learning!</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="loading">Loading curriculum...</div>
      )}

      <style jsx>{`
        .curriculum-viewer {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px;
        }

        .loading {
          text-align: center;
          padding: 50px;
          font-size: 18px;
          color: #666;
        }

        .curriculum-layout {
          display: flex;
          gap: 30px;
          min-height: 600px;
        }

        .modules-sidebar {
          width: 350px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .curriculum-desc {
          font-size: 14px;
          opacity: 0.9;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .module-item {
          margin-bottom: 15px;
        }

        .module-item h3 {
          cursor: pointer;
          padding: 15px;
          background: rgba(255,255,255,0.1);
          margin: 0 0 8px 0;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-size: 16px;
        }

        .module-item h3:hover {
          background: rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }

        .module-item h3.active {
          background: rgba(255,255,255,0.25);
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .module-desc {
          font-size: 13px;
          opacity: 0.8;
          margin: 0 0 10px 0;
          padding: 0 15px;
        }

        .lessons-list {
          list-style: none;
          padding: 0;
          margin: 10px 0 0 0;
        }

        .lessons-list li {
          cursor: pointer;
          padding: 10px 20px;
          margin: 3px 0;
          background: rgba(255,255,255,0.05);
          border-radius: 6px;
          font-size: 14px;
          transition: all 0.2s ease;
        }

        .lessons-list li:hover {
          background: rgba(255,255,255,0.15);
          padding-left: 25px;
        }

        .lessons-list li.active {
          background: #28a745;
          box-shadow: 0 2px 8px rgba(40,167,69,0.3);
        }

        .lesson-content {
          flex: 1;
          padding: 30px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .theory-section, .example-section, .exercise-section {
          margin: 25px 0;
          padding: 20px;
          border-radius: 8px;
        }

        .theory-section {
          background: #f8f9ff;
          border-left: 4px solid #667eea;
        }

        .example-section {
          background: #f0f9ff;
          border-left: 4px solid #0ea5e9;
        }

        .exercise-section {
          background: #f0fdf4;
          border-left: 4px solid #22c55e;
        }

        .theory-section h3, .example-section h3, .exercise-section h3 {
          margin-top: 0;
          color: #333;
          font-size: 18px;
        }

        pre {
          background: #1e293b;
          color: #e2e8f0;
          padding: 20px;
          border-radius: 8px;
          overflow-x: auto;
          font-family: 'Courier New', monospace;
          line-height: 1.5;
        }

        code {
          font-family: 'Courier New', monospace;
          background: #f1f5f9;
          padding: 2px 6px;
          border-radius: 4px;
          color: #1e293b;
        }

        .practice-btn {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.3);
        }

        .practice-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(34, 197, 94, 0.4);
        }

        .welcome-message {
          text-align: center;
          padding: 60px 40px;
        }

        .welcome-message h2 {
          color: #333;
          margin-bottom: 20px;
          font-size: 2.5rem;
        }

        .stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin: 30px 0;
        }

        .stat {
          text-align: center;
          padding: 20px;
          background: linear-gradient(135deg, #f8fafc, #e2e8f0);
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .stat strong {
          display: block;
          font-size: 2rem;
          color: #667eea;
          margin-bottom: 5px;
        }

        .stat span {
          color: #666;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          .curriculum-layout {
            flex-direction: column;
          }
          
          .modules-sidebar {
            width: 100%;
          }
          
          .stats {
            flex-direction: column;
            gap: 20px;
          }
        }order-radius: 8px;
          overflow-x: auto;
          font-size: 14px;
          line-height: 1.5;
        }

        .practice-btn {
          background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 15px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(34,197,94,0.3);
        }

        .practice-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(34,197,94,0.4);
        }

        .welcome-message {
          text-align: center;
          padding: 60px 40px;
          color: #666;
        }

        .welcome-message h2 {
          color: #333;
          margin-bottom: 15px;
          font-size: 28px;
        }

        .stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin: 30px 0;
        }

        .stat {
          text-align: center;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 12px;
          min-width: 100px;
        }

        .stat strong {
          display: block;
          font-size: 24px;
          margin-bottom: 5px;
        }

        .stat span {
          font-size: 14px;
          opacity: 0.9;
        }
      `}</style>
    </div>
  );
};

export default CurriculumViewer;