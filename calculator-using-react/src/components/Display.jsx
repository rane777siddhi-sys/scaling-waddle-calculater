import React from 'react';
import './Display.css';

function Display({ history, value }) {
  return (
    <div className="display" aria-live="polite">
      <div className="display-history">{history || '\u00a0'}</div>
      <div className="display-value">{value}</div>
    </div>
  );
}

export default Display;
