import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [colorScheme, setColorScheme] = useState('blue');

  // Corporate color schemes
  const colorSchemes = {
    blue: {
      name: 'Corporate Blue',
      primary: '#1e40af',
      secondary: '#3b82f6',
      accent: '#60a5fa',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      light: {
        background: '#ffffff',
        surface: '#f8fafc',
        text: '#1f2937',
        textSecondary: '#6b7280',
        border: '#e5e7eb'
      },
      dark: {
        background: '#0f172a',
        surface: '#1e293b',
        text: '#f1f5f9',
        textSecondary: '#94a3b8',
        border: '#334155'
      }
    },
    gray: {
      name: 'Professional Gray',
      primary: '#374151',
      secondary: '#6b7280',
      accent: '#9ca3af',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      light: {
        background: '#ffffff',
        surface: '#f9fafb',
        text: '#111827',
        textSecondary: '#6b7280',
        border: '#d1d5db'
      },
      dark: {
        background: '#111827',
        surface: '#1f2937',
        text: '#f9fafb',
        textSecondary: '#9ca3af',
        border: '#374151'
      }
    },
    green: {
      name: 'Corporate Green',
      primary: '#059669',
      secondary: '#10b981',
      accent: '#34d399',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      light: {
        background: '#ffffff',
        surface: '#f0fdf4',
        text: '#14532d',
        textSecondary: '#6b7280',
        border: '#d1fae5'
      },
      dark: {
        background: '#0c1e0f',
        surface: '#14532d',
        text: '#f0fdf4',
        textSecondary: '#86efac',
        border: '#166534'
      }
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('adminTheme');
    const savedColorScheme = localStorage.getItem('adminColorScheme');
    
    if (savedTheme) setTheme(savedTheme);
    if (savedColorScheme) setColorScheme(savedColorScheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('adminTheme', theme);
    localStorage.setItem('adminColorScheme', colorScheme);
    applyTheme();
  }, [theme, colorScheme]);

  const applyTheme = () => {
    const root = document.documentElement;
    const scheme = colorSchemes[colorScheme];
    const themeColors = scheme[theme];

    // Apply CSS custom properties
    root.style.setProperty('--color-primary', scheme.primary);
    root.style.setProperty('--color-secondary', scheme.secondary);
    root.style.setProperty('--color-accent', scheme.accent);
    root.style.setProperty('--color-success', scheme.success);
    root.style.setProperty('--color-warning', scheme.warning);
    root.style.setProperty('--color-danger', scheme.danger);
    
    root.style.setProperty('--color-background', themeColors.background);
    root.style.setProperty('--color-surface', themeColors.surface);
    root.style.setProperty('--color-text', themeColors.text);
    root.style.setProperty('--color-text-secondary', themeColors.textSecondary);
    root.style.setProperty('--color-border', themeColors.border);

    // Apply theme class to body
    document.body.className = `theme-${theme} scheme-${colorScheme}`;
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const changeColorScheme = (newScheme) => {
    setColorScheme(newScheme);
  };

  const value = {
    theme,
    colorScheme,
    colorSchemes,
    toggleTheme,
    changeColorScheme,
    setTheme,
    setColorScheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
