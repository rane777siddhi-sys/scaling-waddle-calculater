import React from 'react';
import './Button.css';

function Button({ label, extraClass = '', onClick }) {
  return (
    <button className={`calculator-button ${extraClass}`} type="button" onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;
