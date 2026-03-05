export const LESSON_DATA: Record<string, { theory: string; example: string; tryIt: string }> = {
  'HTML Introduction and Structure': {
    theory: 'HTML is the skeleton of every webpage. It uses tags like <html>, <head>, and <body> to give structure. Think of it like building a house — HTML is the walls and rooms.',
    example: `<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello World!</h1>
    <p>This is my first webpage.</p>
  </body>
</html>`,
    tryIt: 'Change the h1 text and add a second paragraph below it.'
  },
  'HTML Elements and Tags': {
    theory: 'HTML elements are the building blocks of a page. Most have an opening tag <tag> and closing tag </tag>. Tags like <h1>-<h6> are headings, <p> is a paragraph, <strong> makes text bold, <em> makes it italic.',
    example: `<h1>Big Heading</h1>
<h2>Smaller Heading</h2>
<p>A paragraph with <strong>bold</strong> and <em>italic</em> text.</p>
<p>Another paragraph below.</p>`,
    tryIt: 'Add an h3 heading and a paragraph with both bold and italic words.'
  },
  'HTML Attributes': {
    theory: 'Attributes give extra information to HTML elements. They go inside the opening tag. For example: id="name" gives an element a unique name, class="style" groups elements, href="url" sets a link destination.',
    example: `<h1 id="main-title">My Website</h1>
<p class="intro">Welcome to my site!</p>
<a href="https://google.com">Visit Google</a>
<img src="photo.jpg" alt="A photo" width="200">`,
    tryIt: 'Add an id to a paragraph and a class to a heading.'
  },
  'HTML Headings and Paragraphs': {
    theory: 'Headings (h1 to h6) show importance — h1 is the biggest, h6 is the smallest. Paragraphs use <p> tags. Use headings to organize your content like chapters in a book.',
    example: `<h1>Chapter 1: The Beginning</h1>
<p>This is the first paragraph of the story.</p>
<h2>Section 1.1</h2>
<p>More details about this section go here.</p>
<h3>Sub-section</h3>
<p>Even more detail here.</p>`,
    tryIt: 'Create a page about your favorite topic with h1, h2, and two paragraphs.'
  },
  'HTML Links and Images': {
    theory: 'Links use <a href="url"> to connect pages. Images use <img src="url" alt="description">. The alt text is shown if the image fails to load and helps screen readers.',
    example: `<a href="https://wikipedia.org">Visit Wikipedia</a>
<br>
<a href="page2.html">Go to Page 2</a>
<br>
<img src="https://via.placeholder.com/200x100" alt="Sample image">`,
    tryIt: 'Add a link to your favorite website and an image below it.'
  },
  'HTML Lists (Ordered, Unordered, Description)': {
    theory: 'Lists organize items. <ul> is unordered (bullet points), <ol> is ordered (numbers), <li> is each item. Description lists use <dl>, <dt> for term, <dd> for definition.',
    example: `<h3>Shopping List</h3>
<ul>
  <li>Apples</li>
  <li>Bread</li>
  <li>Milk</li>
</ul>

<h3>Steps to make tea</h3>
<ol>
  <li>Boil water</li>
  <li>Add tea bag</li>
  <li>Wait 3 minutes</li>
</ol>`,
    tryIt: 'Create a top 3 favorite movies list using an ordered list.'
  },
  'HTML Tables': {
    theory: 'Tables display data in rows and columns. <table> wraps everything, <tr> is a row, <th> is a header cell, <td> is a data cell.',
    example: `<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>12</td>
    <td>Dar es Salaam</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>14</td>
    <td>Arusha</td>
  </tr>
</table>`,
    tryIt: 'Add a third row to the table with your own data.'
  },
  'HTML Forms and Input Types': {
    theory: 'Forms collect user input. <form> wraps inputs, <input> collects data (text, email, number, checkbox), <label> describes each input, <button type="submit"> sends the form.',
    example: `<form>
  <label>Name: <input type="text" placeholder="Your name"></label>
  <br><br>
  <label>Age: <input type="number" min="1" max="100"></label>
  <br><br>
  <label>Email: <input type="email" placeholder="you@email.com"></label>
  <br><br>
  <button type="submit">Submit</button>
</form>`,
    tryIt: 'Add a password field and a checkbox for "I agree to terms".'
  },
  'HTML5 Semantic Elements': {
    theory: 'Semantic elements describe their meaning. <header> is the top section, <nav> is navigation, <main> is main content, <article> is a self-contained piece, <footer> is the bottom. They help browsers and screen readers understand your page.',
    example: `<header>
  <h1>My Blog</h1>
  <nav>
    <a href="/">Home</a> |
    <a href="/about">About</a>
  </nav>
</header>
<main>
  <article>
    <h2>My First Post</h2>
    <p>This is the article content.</p>
  </article>
</main>
<footer>
  <p>© 2024 My Blog</p>
</footer>`,
    tryIt: 'Add a second article inside main with a different title and paragraph.'
  },
  'HTML Accessibility Basics': {
    theory: 'Accessibility means making websites usable for everyone, including people with disabilities. Use alt on images, label on inputs, proper heading order, and aria-label for extra context.',
    example: `<!-- Good: image has alt text -->
<img src="dog.jpg" alt="A golden retriever playing in the park">

<!-- Good: input has a label -->
<label for="username">Username:</label>
<input id="username" type="text">

<!-- Good: button is descriptive -->
<button aria-label="Close menu">X</button>`,
    tryIt: 'Add alt text to an image and a label to an input field.'
  },

  'CSS Introduction and Syntax': {
    theory: 'CSS styles HTML elements. The syntax is: selector { property: value; }. The selector targets an element, the property is what you change (color, size), and the value is what you set it to.',
    example: `h1 {
  color: purple;
  font-size: 32px;
  text-align: center;
}

p {
  color: #333333;
  line-height: 1.6;
  font-family: Arial, sans-serif;
}`,
    tryIt: 'Change the h1 color to your favorite color and make the font size 40px.'
  },
  'CSS Selectors (Element, Class, ID)': {
    theory: 'Element selectors target all tags of that type (p {}). Class selectors target elements with a class (.myClass {}). ID selectors target one unique element (#myId {}). Classes can be reused, IDs must be unique.',
    example: `/* Element - targets all paragraphs */
p { color: blue; }

/* Class - targets anything with class="highlight" */
.highlight { background: yellow; }

/* ID - targets the one element with id="title" */
#title { font-size: 36px; color: red; }`,
    tryIt: 'Create a class called "special" that makes text green and bold, then apply it.'
  },
  'CSS Colors and Backgrounds': {
    theory: 'Colors can be named (red), hex (#ff0000), or rgb(255,0,0). Background properties set the background color or image of an element.',
    example: `body {
  background-color: #f0f4f8;
}

h1 {
  color: #1a202c;
}

.card {
  background-color: white;
  color: rgb(50, 50, 50);
  padding: 20px;
}

.warning {
  background-color: #fef3c7;
  color: #92400e;
}`,
    tryIt: 'Create two divs with different background colors and text colors.'
  },
  'CSS Text and Fonts': {
    theory: 'CSS controls text with font-family (typeface), font-size (size), font-weight (bold/normal), text-align (left/center/right), and line-height (spacing between lines).',
    example: `h1 {
  font-family: Georgia, serif;
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  letter-spacing: 2px;
}

p {
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  text-align: justify;
}`,
    tryIt: 'Make a heading centered with letter-spacing, and a paragraph with line-height 2.'
  },
  'CSS Box Model': {
    theory: 'Every element is a box with 4 layers: content (the actual text/image), padding (space inside the border), border (the outline), and margin (space outside the border).',
    example: `.box {
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 3px solid #7c3aed;
  margin: 15px;
  background: #ede9fe;
}

/* box-sizing: border-box makes width include padding+border */
.clean-box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 2px solid black;
}`,
    tryIt: 'Create a box with padding 30px, a red border 2px solid, and margin 20px.'
  },
  'CSS Margins and Padding': {
    theory: 'Margin is space OUTSIDE the element (pushes other elements away). Padding is space INSIDE the element (pushes content away from the border). You can set each side: margin-top, margin-right, margin-bottom, margin-left.',
    example: `.spaced {
  margin: 20px;          /* all sides */
  padding: 10px 20px;    /* top/bottom left/right */
}

.custom {
  margin-top: 10px;
  margin-bottom: 30px;
  padding-left: 15px;
  padding-right: 15px;
}`,
    tryIt: 'Give a paragraph margin-top 40px and padding 20px with a background color.'
  },
  'CSS Borders and Outlines': {
    theory: 'Borders go around elements. border: width style color (e.g. 2px solid red). border-radius rounds the corners. Outline is similar but does not affect layout.',
    example: `.solid-border { border: 2px solid #333; }
.dashed-border { border: 2px dashed #7c3aed; }
.rounded { border: 2px solid #16a34a; border-radius: 12px; }
.circle { border: 3px solid red; border-radius: 50%; width: 80px; height: 80px; }`,
    tryIt: 'Create a circle div using border-radius: 50% with a colored border.'
  },
  'CSS Display and Positioning': {
    theory: 'display controls how elements flow: block (full width, new line), inline (flows with text), inline-block (inline but can have width/height), none (hidden). position: relative moves from normal position, absolute positions relative to parent, fixed stays on screen.',
    example: `.block-el { display: block; background: #ddd; margin: 5px 0; }
.inline-el { display: inline; background: #fef3c7; padding: 4px; }
.hidden { display: none; }

.relative { position: relative; top: 10px; left: 20px; }
.fixed-btn { position: fixed; bottom: 20px; right: 20px; }`,
    tryIt: 'Make two spans display as inline-block with different widths and colors.'
  },
  'CSS Flexbox Layout': {
    theory: 'Flexbox arranges items in a row or column. Set display: flex on the parent. justify-content aligns items horizontally (flex-start, center, space-between). align-items aligns vertically (center, stretch). gap adds space between items.',
    example: `.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.card {
  flex: 1;
  padding: 20px;
  background: #ede9fe;
  border-radius: 8px;
  text-align: center;
}`,
    tryIt: 'Create 3 colored boxes in a row using flexbox with space-between.'
  },
  'CSS Grid Layout': {
    theory: 'CSS Grid creates two-dimensional layouts (rows AND columns). Set display: grid on the parent. grid-template-columns defines columns (e.g. repeat(3, 1fr) = 3 equal columns). gap adds space between cells.',
    example: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.grid-item {
  background: #dbeafe;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}`,
    tryIt: 'Create a 2x2 grid with 4 colored cells using CSS Grid.'
  },
  'CSS Responsive Design': {
    theory: 'Responsive design makes websites look good on all screen sizes. Use media queries to apply different styles at different widths. @media (max-width: 768px) targets screens smaller than 768px (tablets/phones).',
    example: `.container { width: 1000px; }

/* On screens smaller than 768px */
@media (max-width: 768px) {
  .container { width: 100%; }
  .sidebar { display: none; }
  h1 { font-size: 24px; }
}

/* On screens smaller than 480px */
@media (max-width: 480px) {
  body { font-size: 14px; }
}`,
    tryIt: 'Add a media query that changes the background color on small screens.'
  },
  'CSS Animations and Transitions': {
    theory: 'Transitions smoothly change a property over time. transition: property duration. Animations use @keyframes to define steps. animation: name duration applies it.',
    example: `/* Transition on hover */
.btn {
  background: #7c3aed;
  transition: background 0.3s ease;
}
.btn:hover { background: #5b21b6; }

/* Keyframe animation */
@keyframes bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}
.bouncing { animation: bounce 1s infinite; }`,
    tryIt: 'Add a hover transition to a button that changes its color smoothly.'
  },

  'JavaScript Introduction and Syntax': {
    theory: 'JavaScript makes pages interactive. It runs in the browser. You write code in <script> tags or .js files. console.log() prints to the browser console. Comments start with // for one line or /* */ for multiple lines.',
    example: `// This is a comment
console.log('Hello from JavaScript!');

// Show an alert popup
alert('Welcome to the page!');

// Write to the page
document.getElementById('output').innerHTML = 'JS is working! 🎉';`,
    tryIt: 'Change the innerHTML message to say your name.'
  },
  'Variables and Data Types': {
    theory: 'Variables store data. Use let for values that change, const for values that stay the same. Data types: String ("text"), Number (42), Boolean (true/false), Array ([1,2,3]), Object ({key: value}).',
    example: `let name = 'Amina';
const age = 13;
let isStudent = true;

let colors = ['red', 'green', 'blue'];
let person = { name: 'Amina', city: 'Dar es Salaam' };

document.getElementById('output').innerHTML =
  name + ' is ' + age + ' years old. Student: ' + isStudent;`,
    tryIt: 'Create variables for your name, age, and favorite food, then display them.'
  },
  'Operators and Expressions': {
    theory: 'Operators perform operations. Arithmetic: + - * / %. Comparison: == === != > < >= <=. Logical: && (and) || (or) ! (not). The === checks value AND type (preferred over ==).',
    example: `let a = 10, b = 3;

document.getElementById('output').innerHTML =
  'Add: ' + (a + b) + '<br>' +
  'Subtract: ' + (a - b) + '<br>' +
  'Multiply: ' + (a * b) + '<br>' +
  'Divide: ' + (a / b).toFixed(2) + '<br>' +
  'Remainder: ' + (a % b) + '<br>' +
  'Is a > b? ' + (a > b);`,
    tryIt: 'Calculate and display the area of a rectangle (width * height).'
  },
  'Control Structures (if/else, loops)': {
    theory: 'if/else makes decisions. for loops repeat code a set number of times. while loops repeat while a condition is true. break exits a loop early, continue skips to the next iteration.',
    example: `let score = 75;
let message = '';

if (score >= 90) {
  message = 'A - Outstanding!';
} else if (score >= 70) {
  message = 'B - Good job!';
} else if (score >= 50) {
  message = 'C - You passed!';
} else {
  message = 'Try again!';
}

document.getElementById('output').innerHTML = message;`,
    tryIt: 'Change the score variable and see the different messages.'
  },
  'Functions and Scope': {
    theory: 'Functions are reusable blocks of code. Define with function name() {}. Call with name(). Parameters are inputs, return sends back a value. Variables inside a function are local (not accessible outside).',
    example: `function greet(name) {
  return 'Hello, ' + name + '! 👋';
}

function add(a, b) {
  return a + b;
}

let result = greet('Amina');
let sum = add(5, 3);

document.getElementById('output').innerHTML =
  result + '<br>5 + 3 = ' + sum;`,
    tryIt: 'Create a function that multiplies two numbers and displays the result.'
  },
  'Arrays and Objects': {
    theory: 'Arrays store lists: let arr = [1,2,3]. Access with arr[0]. Add with push(), remove last with pop(), get length with .length. Objects store key-value pairs: let obj = {name: "Ali", age: 12}. Access with obj.name.',
    example: `let fruits = ['Apple', 'Banana', 'Mango'];
fruits.push('Orange');

let student = { name: 'Ali', age: 12, grade: 'A' };

let html = '<b>Fruits:</b> ' + fruits.join(', ');
html += '<br><b>Student:</b> ' + student.name + ', Age: ' + student.age;

document.getElementById('output').innerHTML = html;`,
    tryIt: 'Add two more fruits to the array and display the total count.'
  },
  'DOM Manipulation': {
    theory: 'The DOM is the live HTML of the page. JavaScript can read and change it. getElementById() finds one element. querySelector() finds by CSS selector. innerHTML sets HTML content. style changes CSS. classList adds/removes classes.',
    example: `// Change text
document.getElementById('output').innerHTML = '<b>Changed!</b>';

// Change style
document.getElementById('output').style.color = 'purple';
document.getElementById('output').style.fontSize = '24px';

// Create new element
let newP = document.createElement('p');
newP.textContent = 'I was created by JavaScript!';
document.body.appendChild(newP);`,
    tryIt: 'Change the output text color to blue and font size to 20px.'
  },
  'Event Handling': {
    theory: 'Events are things that happen: click, mouseover, keydown, submit. addEventListener(event, function) listens for events. The event object has info about what happened (e.target is the element clicked).',
    example: `document.getElementById('output').innerHTML =
  '<button id="btn" style="padding:10px 20px;background:#7c3aed;color:white;border:none;border-radius:6px;cursor:pointer">Click me!</button>' +
  '<p id="msg">Waiting...</p>';

document.getElementById('btn').addEventListener('click', function() {
  document.getElementById('msg').innerHTML = 'You clicked! 🎉';
  document.getElementById('msg').style.color = 'green';
});`,
    tryIt: 'Add a mouseover event that changes the button color when you hover.'
  },
  'Error Handling': {
    theory: 'Errors crash your code. try/catch handles errors gracefully. Code in try runs normally. If an error occurs, catch runs instead. finally always runs. throw creates a custom error.',
    example: `function divide(a, b) {
  try {
    if (b === 0) throw new Error('Cannot divide by zero!');
    return a / b;
  } catch (error) {
    return 'Error: ' + error.message;
  }
}

document.getElementById('output').innerHTML =
  '10 / 2 = ' + divide(10, 2) + '<br>' +
  '10 / 0 = ' + divide(10, 0);`,
    tryIt: 'Add a try/catch that handles when a variable is undefined.'
  },
  'Asynchronous JavaScript (Promises, Async/Await)': {
    theory: 'Async code runs without blocking. Promises represent future values (.then() for success, .catch() for error). async/await is cleaner syntax — await pauses until a promise resolves. fetch() gets data from URLs.',
    example: `async function getUser() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users/1');
    let user = await response.json();
    document.getElementById('output').innerHTML =
      'Name: ' + user.name + '<br>Email: ' + user.email;
  } catch (error) {
    document.getElementById('output').innerHTML = 'Error: ' + error.message;
  }
}

getUser();`,
    tryIt: 'Change the user ID from 1 to 2 and see different data.'
  },
  'Local Storage and Session Storage': {
    theory: 'localStorage saves data in the browser permanently (survives page refresh). sessionStorage saves data only for the current tab session. Both use setItem(key, value), getItem(key), removeItem(key).',
    example: `// Save data
localStorage.setItem('username', 'Amina');
localStorage.setItem('score', '95');

// Read data
let name = localStorage.getItem('username');
let score = localStorage.getItem('score');

document.getElementById('output').innerHTML =
  'Saved: ' + name + ' with score ' + score +
  '<br><small>Open a new tab — data is still there!</small>';`,
    tryIt: 'Save your name and favorite color to localStorage and display them.'
  },
  'JavaScript ES6+ Features': {
    theory: 'ES6 added modern features: arrow functions (=>), template literals (backtick strings), destructuring, spread operator (...), let/const, default parameters, and modules.',
    example: `// Arrow function
const greet = name => \`Hello, \${name}! 👋\`;

// Destructuring
const { city, country } = { city: 'Dar es Salaam', country: 'Tanzania' };

// Spread operator
const nums = [1, 2, 3];
const more = [...nums, 4, 5];

// Template literal
document.getElementById('output').innerHTML =
  \`\${greet('Amina')}<br>City: \${city}, \${country}<br>Numbers: \${more.join(', ')}\`;`,
    tryIt: 'Use a template literal to display your name, age, and city in one string.'
  },

  'React.js Fundamentals': {
    theory: 'React builds UIs from components — reusable pieces of code that return HTML-like JSX. useState stores data that can change. When state changes, React re-renders the component automatically.',
    example: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
    tryIt: 'Add a -1 button that decreases the count.'
  },
  'Components and Props': {
    theory: 'Props pass data from parent to child components. They are read-only. Define props as function parameters. Use them like HTML attributes when rendering the component.',
    example: `function Card({ title, description, color }) {
  return (
    <div style={{ background: color, padding: 16, borderRadius: 8 }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

// Usage
<Card title="HTML" description="Structure" color="#dbeafe" />
<Card title="CSS" description="Styling" color="#dcfce7" />`,
    tryIt: 'Add a third prop called "icon" and display it before the title.'
  },
  'State Management': {
    theory: 'State is data that changes over time in a component. useState returns [value, setter]. Calling the setter re-renders the component. For shared state, lift it up to the parent component.',
    example: `function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
      <p>Light is: {isOn ? 'ON 💡' : 'OFF 🌑'}</p>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? 'Turn Off' : 'Turn On'}
      </button>
    </div>
  );
}`,
    tryIt: 'Add a color state that changes the background when the light is on.'
  },
  'React Hooks': {
    theory: 'Hooks are functions that add features to components. useState stores state. useEffect runs code after render (for fetching data, timers). useRef stores a value without re-rendering.',
    example: `import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval); // cleanup
  }, []);

  return <h2>Time: {seconds}s</h2>;
}`,
    tryIt: 'Add a Reset button that sets seconds back to 0.'
  },
  'Node.js and Express.js': {
    theory: 'Node.js runs JavaScript on the server. Express.js is a framework that makes building servers easy. app.get() handles GET requests, app.post() handles POST. res.json() sends JSON back to the client.',
    example: `const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
  ]);
});

app.listen(3000, () => console.log('Server on port 3000'));`,
    tryIt: 'Add a /products route that returns a list of 3 products.'
  },
  'RESTful API Design': {
    theory: 'REST APIs use HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove). URLs represent resources (/users, /users/1). Always return proper status codes: 200 OK, 201 Created, 404 Not Found.',
    example: `// GET all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET one user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// POST create user
app.post('/api/users', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});`,
    tryIt: 'Add a DELETE route that removes a user by ID.'
  },
};
