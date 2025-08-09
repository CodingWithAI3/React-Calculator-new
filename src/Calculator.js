import React, { useState } from 'react';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);

  const inputNumber = (num) => {
    if (waitingForSecondNumber) {
      setDisplay(num);
      setWaitingForSecondNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
    setEquation(equation + num);
  };

  const inputOperator = (op) => {
    setFirstNumber(parseFloat(display));
    setOperator(op);
    setWaitingForSecondNumber(true);
    setEquation(equation + ' ' + op + ' ');
  };

  const inputDecimal = () => {
    if (waitingForSecondNumber) {
      setDisplay('0.');
      setWaitingForSecondNumber(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const inputSymbol = (symbol) => {
    setDisplay(display + symbol);
    setEquation(equation + symbol);
  };

  const calculate = () => {
    if (operator === null || waitingForSecondNumber) return;

    let result;
    const first = parseFloat(firstNumber);
    const displayParts = display.split(' ');
    const secondNumber = parseFloat(displayParts[displayParts.length - 1]);
    
    if (isNaN(first) || isNaN(secondNumber)) {
      setDisplay('Error');
      return;
    }

    switch (operator) {
      case '+':
        result = first + secondNumber;
        break;
      case '-':
        result = first - secondNumber;
        break;
      case 'x':
        result = first * secondNumber;
        break;
      case '/':
      case '÷':
        if (secondNumber === 0) {
          setDisplay('Error: Division by 0');
          return;
        }
        result = first / secondNumber;
        break;
      default:
        return;
    }

    // Handle decimal places and round very long results
    result = parseFloat(result.toFixed(8));
    setDisplay(result.toString());
    setEquation(result.toString());
    setOperator(null);
    setFirstNumber(null);
    setWaitingForSecondNumber(false);
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
  };

  const deleteLastChar = () => {
    if (display.length === 1) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="equation">{equation || '0'}</div>
        <div className="result">{display}</div>
      </div>
      <div className="buttons">
        <button onClick={clear}>AC</button>
        <button onClick={deleteLastChar}>DEL</button>
        <button onClick={() => inputOperator('x')}>×</button>
        <button onClick={() => inputOperator('/')}>÷</button>

        <button onClick={() => inputNumber('7')}>7</button>
        <button onClick={() => inputNumber('8')}>8</button>
        <button onClick={() => inputNumber('9')}>9</button>
        <button onClick={() => inputOperator('-')}>-</button>

        <button onClick={() => inputNumber('4')}>4</button>
        <button onClick={() => inputNumber('5')}>5</button>
        <button onClick={() => inputNumber('6')}>6</button>
        <button onClick={() => inputOperator('+')}>+</button>

        <button onClick={() => inputNumber('1')}>1</button>
        <button onClick={() => inputNumber('2')}>2</button>
        <button onClick={() => inputNumber('3')}>3</button>
        <button onClick={calculate}>=</button>

        <button onClick={() => inputNumber('0')} className="span-2">0</button>
        <button onClick={inputDecimal}>.</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
