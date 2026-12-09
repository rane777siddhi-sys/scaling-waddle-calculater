import React from 'react';
import Button from './Button.jsx';
import './Keypad.css';

function Keypad({ onDigit, onOperator, onDecimal, onEquals, onClear, onDelete }) {
  const buttons = [
    { label: 'C', extraClass: 'button-control', action: onClear },
    { label: 'DEL', extraClass: 'button-control', action: onDelete },
    { label: '÷', extraClass: 'button-operator', action: () => onOperator('/') },
    { label: '×', extraClass: 'button-operator', action: () => onOperator('*') },
    { label: '7', extraClass: '', action: () => onDigit('7') },
    { label: '8', extraClass: '', action: () => onDigit('8') },
    { label: '9', extraClass: '', action: () => onDigit('9') },
    { label: '−', extraClass: 'button-operator', action: () => onOperator('-') },
    { label: '4', extraClass: '', action: () => onDigit('4') },
    { label: '5', extraClass: '', action: () => onDigit('5') },
    { label: '6', extraClass: '', action: () => onDigit('6') },
    { label: '+', extraClass: 'button-operator', action: () => onOperator('+') },
    { label: '1', extraClass: '', action: () => onDigit('1') },
    { label: '2', extraClass: '', action: () => onDigit('2') },
    { label: '3', extraClass: '', action: () => onDigit('3') },
    { label: '=', extraClass: 'button-equals', action: onEquals },
    { label: '0', extraClass: 'button-zero', action: () => onDigit('0') },
    { label: '.', extraClass: '', action: onDecimal },
  ];

  return (
    <div className="keypad">
      {buttons.map((button) => (
        <Button
          key={button.label}
          label={button.label}
          extraClass={button.extraClass}
          onClick={button.action}
        />
      ))}
    </div>
  );
}

export default Keypad;
