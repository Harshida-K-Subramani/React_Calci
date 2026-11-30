# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : HARSHIDA K S
## Reg No : 212224040108

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

**1. Calculator.js**

```jsx
import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const calculate = () => {
    try {
      setDisplay(String(eval(display)));
    } catch {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('');
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>
      <input type="text" value={display} readOnly />

      <div className="buttons">
        {['7','8','9','/','4','5','6','*',
          '1','2','3','-','0','.','=','+','C']
          .map((item) => (
            <button key={item} onClick={() => {
              if (item === '=') calculate();
              else if (item === 'C') clear();
              else handleClick(item);
            }}>
              {item}
            </button>
          ))}
      </div>
    </div>
  );
}

export default Calculator;
```

**2. Calculator.css**

```css
body {
  background: #e8eaf6;
  font-family: Arial, sans-serif;
}

.calculator {
  width: 300px;
  margin: 80px auto;
  padding: 20px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px #aaa;
  text-align: center;
}

.calculator h2 {
  color: #333;
}

.calculator input {
  width: 90%;
  height: 45px;
  margin-bottom: 15px;
  font-size: 22px;
  text-align: right;
  padding: 5px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  height: 50px;
  font-size: 18px;
  border: none;
  border-radius: 8px;
  background: #dce1f5;
  cursor: pointer;
}

.buttons button:hover {
  background: #9fa8da;
}
```

**3. App.js**

```jsx
import React from 'react';
import Calculator from './Calculator';

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;
```


## OUTPUT

![alt text](../op.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.