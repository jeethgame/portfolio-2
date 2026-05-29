import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('mono');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') === 'colorful' ? 'colorful' : 'mono';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (themeName) => {
    const root = document.documentElement;
    root.classList.remove('dark-hud');
    root.style.colorScheme = 'light';
    root.setAttribute('data-theme', themeName);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'mono' ? 'colorful' : 'mono';
    setTheme(newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    localStorage.setItem('pj-theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
