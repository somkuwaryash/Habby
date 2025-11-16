import React, { createContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Theme, lightTheme, darkTheme } from '../types/theme';
import { getThemePreference, setThemePreference } from '../services/storage';

/**
 * Theme Context Type Definition
 * Provides theme object, dark mode state, and toggle function
 */
interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

/**
 * Theme Context
 * Makes theme values accessible throughout the app
 */
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Theme Provider Component
 * Manages theme state and persistence
 * 
 * Features:
 * - Loads saved theme preference on mount
 * - Provides theme toggle functionality
 * - Persists theme changes to AsyncStorage
 * - Memoizes theme object to prevent unnecessary re-renders
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  // Load saved theme preference on mount
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await getThemePreference();
      if (savedTheme) {
        setIsDark(savedTheme === 'dark');
      }
    };
    loadTheme();
  }, []);

  // Toggle theme and persist the change
  const toggleTheme = () => {
    setIsDark((prev) => {
      const newValue = !prev;
      setThemePreference(newValue ? 'dark' : 'light');
      return newValue;
    });
  };

  // Memoize theme object to prevent unnecessary re-renders
  const theme = useMemo(() => (isDark ? darkTheme : lightTheme), [isDark]);

  const value = useMemo(
    () => ({
      theme,
      isDark,
      toggleTheme,
    }),
    [theme, isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
