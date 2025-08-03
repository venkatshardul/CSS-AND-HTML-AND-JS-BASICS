// JavaScript Learning Hub - Complete JavaScript Basics

// ===== JAVASCRIPT BASICS EXAMPLES =====

// 1. Variables & Data Types
function showVariables() {
    const output = document.getElementById('variables-output');
    
    // Demonstrating different data types
    let name = "John";
    const age = 25;
    let isStudent = true;
    let hobbies = ["coding", "reading", "gaming"];
    let person = {
        name: "Alice",
        age: 30,
        city: "New York"
    };
    
    let outputText = `
📝 Variables & Data Types Demo:

String: "${name}" (type: ${typeof name})
Number: ${age} (type: ${typeof age})
Boolean: ${isStudent} (type: ${typeof isStudent})
Array: [${hobbies.join(', ')}] (type: ${typeof hobbies})
Object: ${JSON.stringify(person, null, 2)} (type: ${typeof person})

💡 Key Points:
• let: can be reassigned
• const: cannot be reassigned
• JavaScript is dynamically typed
• Arrays and Objects are reference types
    `;
    
    output.innerHTML = outputText;
}

// 2. Functions
function runGreet() {
    const nameInput = document.getElementById('name-input');
    const output = document.getElementById('greet-output');
    const name = nameInput.value.trim();
    
    if (name === '') {
        output.innerHTML = '❌ Please enter a name!';
        return;
    }
    
    // Function declaration
    function greet(name) {
        return `Hello, ${name}!`;
    }
    
    // Arrow function
    const greetArrow = (name) => `Hi there, ${name}!`;
    
    // Function with default parameter
    const greetWithTime = (name, time = 'today') => `Good ${time}, ${name}!`;
    
    let outputText = `
🎯 Functions Demo:

Function Declaration: "${greet(name)}"
Arrow Function: "${greetArrow(name)}"
With Default Parameter: "${greetWithTime(name)}"
With Custom Time: "${greetWithTime(name, 'morning')}"

💡 Key Points:
• Functions are first-class citizens
• Arrow functions are concise
• Default parameters provide fallback values
• Functions can return any data type
    `;
    
    output.innerHTML = outputText;
}

// 3. Arrays & Loops
function demonstrateArrays() {
    const output = document.getElementById('arrays-output');
    
    // Sample array
    let fruits = ["apple", "banana", "orange"];
    
    // Array methods
    fruits.push("grape"); // Add to end
    fruits.unshift("mango"); // Add to beginning
    let removedFruit = fruits.pop(); // Remove from end
    let firstFruit = fruits.shift(); // Remove from beginning
    
    // Array iteration
    let doubledNumbers = [1, 2, 3, 4, 5].map(num => num * 2);
    let evenNumbers = [1, 2, 3, 4, 5, 6].filter(num => num % 2 === 0);
    let sum = [1, 2, 3, 4, 5].reduce((acc, num) => acc + num, 0);
    
    // Traditional for loop
    let forLoopResult = [];
    for (let i = 0; i < fruits.length; i++) {
        forLoopResult.push(fruits[i].toUpperCase());
    }
    
    // For...of loop
    let forOfResult = [];
    for (let fruit of fruits) {
        forOfResult.push(fruit.length);
    }
    
    // ForEach
    let forEachResult = [];
    fruits.forEach(fruit => forEachResult.push(fruit.charAt(0)));
    
    let outputText = `
🔄 Arrays & Loops Demo:

Original Array: [${fruits}]
After push("grape"): [${fruits}]
After unshift("mango"): [${fruits}]
Removed from end: "${removedFruit}"
Removed from beginning: "${firstFruit}"
Final array: [${fruits}]

Array Methods:
• Map: [1,2,3,4,5] → [${doubledNumbers.join(',')}]
• Filter (even): [1,2,3,4,5,6] → [${evenNumbers.join(',')}]
• Reduce (sum): [1,2,3,4,5] → ${sum}

Loop Examples:
• For Loop: [${forLoopResult.join(',')}]
• For...of Loop: [${forOfResult.join(',')}]
• ForEach: [${forEachResult.join(',')}]

💡 Key Points:
• Arrays are zero-indexed
• Use push/pop for end operations
• Use unshift/shift for beginning operations
• Map, filter, reduce are powerful array methods
• Different loops for different use cases
    `;
    
    output.innerHTML = outputText;
}

// 4. Objects
function demonstrateObjects() {
    const output = document.getElementById('objects-output');
    
    // Object literal
    let person = {
        name: "John Doe",
        age: 30,
        city: "New York",
        hobbies: ["reading", "coding"],
        greet() {
            return `Hello, I'm ${this.name}!`;
        }
    };
    
    // Object methods
    let keys = Object.keys(person);
    let values = Object.values(person);
    let entries = Object.entries(person);
    
    // Destructuring
    let { name, age, city } = person;
    
    // Spread operator
    let personCopy = { ...person };
    personCopy.age = 31;
    
    // Object methods
    let hasName = person.hasOwnProperty('name');
    let hasEmail = person.hasOwnProperty('email');
    
    let outputText = `
🏗️ Objects Demo:

Person Object:
${JSON.stringify(person, null, 2)}

Object Methods:
• Keys: [${keys.join(', ')}]
• Values: [${values.join(', ')}]
• Entries: ${entries.length} key-value pairs

Destructuring:
• Name: ${name}
• Age: ${age}
• City: ${city}

Spread Operator:
• Original age: ${person.age}
• Copy age: ${personCopy.age}

Property Checks:
• Has 'name' property: ${hasName}
• Has 'email' property: ${hasEmail}

Method Call:
• ${person.greet()}

💡 Key Points:
• Objects store key-value pairs
• Methods are functions stored as properties
• Destructuring extracts properties easily
• Spread operator creates shallow copies
• Use hasOwnProperty() to check properties
    `;
    
    output.innerHTML = outputText;
}

// ===== INTERACTIVE EXAMPLES =====

// Color Changer
let currentColorIndex = 0;
const colors = [
    'linear-gradient(45deg, #3498db, #2980b9)',
    'linear-gradient(45deg, #e74c3c, #c0392b)',
    'linear-gradient(45deg, #27ae60, #229954)',
    'linear-gradient(45deg, #f39c12, #e67e22)',
    'linear-gradient(45deg, #9b59b6, #8e44ad)',
    'linear-gradient(45deg, #1abc9c, #16a085)'
];

function changeColor() {
    const colorBox = document.getElementById('color-box');
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    colorBox.style.background = colors[currentColorIndex];
    
    // Add animation effect
    colorBox.style.transform = 'scale(1.1)';
    setTimeout(() => {
        colorBox.style.transform = 'scale(1)';
    }, 200);
}

function resetColor() {
    const colorBox = document.getElementById('color-box');
    currentColorIndex = 0;
    colorBox.style.background = colors[0];
    colorBox.style.transform = 'scale(1)';
}

// Counter App
let counterValue = 0;

function increment() {
    counterValue++;
    updateCounterDisplay();
    addCounterAnimation('increment');
}

function decrement() {
    counterValue--;
    updateCounterDisplay();
    addCounterAnimation('decrement');
}

function resetCounter() {
    counterValue = 0;
    updateCounterDisplay();
    addCounterAnimation('reset');
}

function updateCounterDisplay() {
    const display = document.getElementById('counter-value');
    display.textContent = counterValue;
    
    // Change color based on value
    if (counterValue > 0) {
        display.style.color = '#27ae60';
    } else if (counterValue < 0) {
        display.style.color = '#e74c3c';
    } else {
        display.style.color = '#2c3e50';
    }
}

function addCounterAnimation(type) {
    const display = document.getElementById('counter-value');
    display.style.transform = 'scale(1.2)';
    setTimeout(() => {
        display.style.transform = 'scale(1)';
    }, 200);
}

// Todo List
let todos = [];

function addTodo() {
    const input = document.getElementById('todo-input');
    const todoText = input.value.trim();
    
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }
    
    const todo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };
    
    todos.push(todo);
    input.value = '';
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span style="text-decoration: ${todo.completed ? 'line-through' : 'none'}; 
                        color: ${todo.completed ? '#7f8c8d' : '#2c3e50'};"
                  onclick="toggleTodo(${todo.id})">
                ${todo.text}
            </span>
            <button onclick="deleteTodo(${todo.id})">Delete</button>
        `;
        todoList.appendChild(li);
    });
}

// ===== MINI PROJECTS =====

// Calculator
let calculatorDisplay = '';
let calculatorResult = 0;
let calculatorOperation = null;
let calculatorNewNumber = true;

function appendToDisplay(value) {
    const display = document.getElementById('calc-display');
    
    if (calculatorNewNumber) {
        calculatorDisplay = value;
        calculatorNewNumber = false;
    } else {
        calculatorDisplay += value;
    }
    
    display.value = calculatorDisplay;
}

function clearDisplay() {
    calculatorDisplay = '';
    calculatorResult = 0;
    calculatorOperation = null;
    calculatorNewNumber = true;
    document.getElementById('calc-display').value = '';
}

function calculate() {
    const display = document.getElementById('calc-display');
    
    try {
        // Replace × with * for evaluation
        let expression = calculatorDisplay.replace(/×/g, '*');
        calculatorResult = eval(expression);
        display.value = calculatorResult;
        calculatorDisplay = calculatorResult.toString();
        calculatorNewNumber = true;
    } catch (error) {
        display.value = 'Error';
        calculatorDisplay = '';
        calculatorNewNumber = true;
    }
}

// Password Generator
function generatePassword() {
    const length = document.getElementById('length-slider').value;
    const uppercase = document.getElementById('uppercase').checked;
    const lowercase = document.getElementById('lowercase').checked;
    const numbers = document.getElementById('numbers').checked;
    const symbols = document.getElementById('symbols').checked;
    
    let charset = '';
    let password = '';
    
    if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) charset += '0123456789';
    if (symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (charset === '') {
        alert('Please select at least one character type!');
        return;
    }
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    
    document.getElementById('password-output').value = password;
}

function copyPassword() {
    const passwordOutput = document.getElementById('password-output');
    const password = passwordOutput.value;
    
    if (password === '') {
        alert('Generate a password first!');
        return;
    }
    
    navigator.clipboard.writeText(password).then(() => {
        alert('Password copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        passwordOutput.select();
        document.execCommand('copy');
        alert('Password copied to clipboard!');
    });
}

// Update length slider display
document.addEventListener('DOMContentLoaded', function() {
    const lengthSlider = document.getElementById('length-slider');
    const lengthValue = document.getElementById('length-value');
    
    if (lengthSlider && lengthValue) {
        lengthSlider.addEventListener('input', function() {
            lengthValue.textContent = this.value;
        });
    }
    
    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to generate password
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const generateBtn = document.querySelector('.generate-btn');
            if (generateBtn) {
                generateBtn.click();
            }
        }
        
        // Escape to clear calculator
        if (e.key === 'Escape') {
            clearDisplay();
        }
    });
    
    // Add some fun Easter eggs
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            document.body.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #dda0dd, #98d8c8)';
            setTimeout(() => {
                document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            }, 3000);
            konamiCode = [];
        }
    });
});

// ===== UTILITY FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Local storage utilities
const Storage = {
    save: function(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            return false;
        }
    },
    
    load: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from localStorage:', e);
            return false;
        }
    }
};

// Save todos to localStorage
function saveTodos() {
    Storage.save('todos', todos);
}

// Load todos from localStorage
function loadTodos() {
    const savedTodos = Storage.load('todos');
    if (savedTodos) {
        todos = savedTodos;
        renderTodos();
    }
}

// Auto-save todos when they change
const debouncedSaveTodos = debounce(saveTodos, 1000);

// Override the original functions to include auto-save
const originalAddTodo = addTodo;
const originalDeleteTodo = deleteTodo;
const originalToggleTodo = toggleTodo;

function addTodo() {
    originalAddTodo();
    debouncedSaveTodos();
}

function deleteTodo(id) {
    originalDeleteTodo(id);
    debouncedSaveTodos();
}

function toggleTodo(id) {
    originalToggleTodo(id);
    debouncedSaveTodos();
}

// Load todos when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
});

// ===== CONSOLE LOGGING FOR LEARNING =====

// Log important concepts to console for learning
console.log(`
🚀 JavaScript Learning Hub Loaded!

Key Concepts Covered:
• Variables & Data Types
• Functions (declaration, arrow, default params)
• Arrays & Array Methods
• Objects & Object Methods
• DOM Manipulation
• Event Handling
• Local Storage
• Performance Optimization (debounce/throttle)

Try these in the console:
• showVariables()
• demonstrateArrays()
• demonstrateObjects()
• console.log(todos) // View todo list
• Storage.save('test', {message: 'Hello!'})
• Storage.load('test')

Happy Learning! 🎓
`); 