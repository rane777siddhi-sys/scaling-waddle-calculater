import React, { useState } from 'react';
import Display from './components/Display.jsx';
import Keypad from './components/Keypad.jsx';
import { computeResult } from './utils/calculator.js';
import './App.css';

function formatResult(result) {
  if (typeof result === 'string') {
    return result;
  }

  return String(Number(result.toPrecision(12)));
}

function formatOperator(operator) {
  if (operator === '*') {
    return '×';
  }

  if (operator === '/') {
    return '÷';
  }

  if (operator === '-') {
    return '−';
  }

  return operator;
}

function App() {
  const [value, setValue] = useState('0');
  const [history, setHistory] = useState('');
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function handleDigit(digit) {
    if (value === 'Cannot divide by 0' || justCalculated || waitingForOperand) {
      setValue(digit);
      setHistory('');
      setWaitingForOperand(false);
      setJustCalculated(false);
      return;
    }

    setValue(value === '0' ? digit : value + digit);
  }

  function handleDecimal() {
    if (value === 'Cannot divide by 0' || justCalculated || waitingForOperand) {
      setValue('0.');
      setHistory('');
      setWaitingForOperand(false);
      setJustCalculated(false);
      return;
    }

    if (!value.includes('.')) {
      setValue(value + '.');
    }
  }

  function handleOperator(nextOperator) {
    if (value === 'Cannot divide by 0') {
      return;
    }

    if (operator && !waitingForOperand) {
      const result = computeResult(storedValue, value, operator);
      const formattedResult = formatResult(result);
      setValue(formattedResult);
      setStoredValue(formattedResult);
      setHistory(`${formattedResult} ${formatOperator(nextOperator)}`);
    } else {
      setStoredValue(value);
      setHistory(`${value} ${formatOperator(nextOperator)}`);
    }

    setOperator(nextOperator);
    setWaitingForOperand(true);
    setJustCalculated(false);
  }

  function handleEquals() {
    if (!operator || storedValue === null || waitingForOperand || value === 'Cannot divide by 0') {
      return;
    }

    const result = computeResult(storedValue, value, operator);
    const formattedResult = formatResult(result);
    setHistory(`${storedValue} ${formatOperator(operator)} ${value} =`);
    setValue(formattedResult);
    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setJustCalculated(true);
  }

  function handleClear() {
    setValue('0');
    setHistory('');
    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setJustCalculated(false);
  }

  function handleDelete() {
    if (value === 'Cannot divide by 0' || justCalculated) {
      handleClear();
      return;
    }

    if (waitingForOperand && operator) {
      setOperator(null);
      setValue(storedValue ?? '0');
      setStoredValue(null);
      setHistory('');
      setWaitingForOperand(false);
      return;
    }

    const shortenedValue = value.slice(0, -1);
    setValue(shortenedValue === '' || shortenedValue === '-' ? '0' : shortenedValue);
  }

  return (
    <main className="page-container">
      <section className="calculator-card" aria-label="Calculator">
        <h1 className="calculator-title">Interactive Calculator</h1>
        <Display history={history} value={value} />
        <Keypad
          onDigit={handleDigit}
          onOperator={handleOperator}
          onDecimal={handleDecimal}
          onEquals={handleEquals}
          onClear={handleClear}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

export default App;
