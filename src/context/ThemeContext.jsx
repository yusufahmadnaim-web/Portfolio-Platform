import React, { createContext, useContext, useState } from 'react';

// Create a context for theme management across the app
const ThemeContext = createContext();

// Custom hook to use the theme context, ensuring it's used within a provider
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// ThemeProvider component that wraps the app to provide theme state
export const ThemeProvider = ({ children }) => {
  // State to hold the current theme: 'light' or 'dark'
  const [theme, setTheme] = useState('light');

  // Function to toggle between light and dark themes
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Provide theme and toggle function to child components
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};