import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    colors: {
      primary: {
        gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
        start: '#6366f1',
        end: '#a855f7',
      },
      secondary: {
        50: theme === 'dark' ? '#1a1a1a' : '#fafafa',
        100: theme === 'dark' ? '#2a2a2a' : '#f4f4f5',
        200: theme === 'dark' ? '#3a3a3a' : '#e4e4e7',
        300: theme === 'dark' ? '#4a4a4a' : '#d4d4d8',
        400: theme === 'dark' ? '#6a6a6a' : '#a1a1aa',
        500: theme === 'dark' ? '#9a9a9a' : '#71717a',
        600: theme === 'dark' ? '#b4b4b4' : '#52525b',
        700: theme === 'dark' ? '#d4d4d4' : '#3f3f46',
        800: theme === 'dark' ? '#e5e5e5' : '#27272a',
        900: theme === 'dark' ? '#f5f5f5' : '#18181b',
      },
      accent: {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
      },
      glass: theme === 'dark' 
        ? 'rgba(255, 255, 255, 0.05)' 
        : 'rgba(255, 255, 255, 0.8)',
      glassBorder: theme === 'dark' 
        ? 'rgba(255, 255, 255, 0.1)' 
        : 'rgba(255, 255, 255, 0.2)',
    }
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
