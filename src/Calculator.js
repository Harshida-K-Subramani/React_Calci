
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
          '1','2','3','-','0','.','=','+','C'].map((item) => (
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
