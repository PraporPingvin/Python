// components/ProgressBar.tsx
import React from 'react';
import type { ProgressBarProps } from '../types';

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="progress-section">
      <div className="progress-header">
        <h2>Ваш прогресс изучения</h2>
        <span>{progress}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default ProgressBar;