import React from 'react';
import '../pages/MatrixBackground.css';

const MatrixBackground = () => {
  return (
    <div className="matrix-container">
      <div className="matrix-pattern">
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i} className="matrix-column"></div>
        ))}
      </div>
      <div className="matrix-pattern">
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i + 40} className="matrix-column"></div>
        ))}
      </div>
      <div className="matrix-pattern">
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i + 80} className="matrix-column"></div>
        ))}
      </div>
      <div className="matrix-pattern">
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i + 120} className="matrix-column"></div>
        ))}
      </div>
      <div className="matrix-pattern">
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i + 160} className="matrix-column"></div>
        ))}
      </div>
    </div>
  );
};

export default MatrixBackground;
