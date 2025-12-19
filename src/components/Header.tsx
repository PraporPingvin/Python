// components/Header.tsx
import React from 'react';
import { BookOpenIcon } from './icon';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <div className="logo-icon">
            <BookOpenIcon />
          </div>
          <h1>Python Learn</h1>
        </div>
        <p className="tagline">Изучайте Python с нуля до продвинутого уровня</p>
      </div>
    </header>
  );
};

export default Header;