import React from 'react';
import { useTheme } from '../context/ThemeContext'; // Hook to access theme context
import './Header.css';

// Header component with navigation and theme toggle
const Header = () => {
  // Get theme and toggle function from context
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header ${theme}`}>
      <div className="logo">
        <h1>Creative Agency</h1>
      </div>
      <nav className="nav">
        <ul>
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      {/* Button to toggle theme */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌙' : '☀️'}
      </button>
    </header>
  );
};

export default Header;