import React, { createContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Theme, themes, ThemeName } from '../types/theme';
import { getThemePreference, setThemePreference } from '../services/storage';

/**
 * Theme Context Type Definition
 * Provides theme object, current theme name, and theme switching function
 */
interface ThemeContextType {
  theme: Theme;
  themeName: ThemeName;
  isDark: boolean;
  setTheme: (name: ThemeName) => void;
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
 * - Provides theme switching functionality
 * - Persists theme changes to AsyncStorage
 * - Memoizes theme object to prevent unnecessary re-renders
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeName, setThemeName] = useState<ThemeName>('light');

  // Load saved theme preference on mount
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await getThemePreference();
      if (savedTheme && savedTheme in themes) {
        setThemeName(savedTheme as ThemeName);
      }
    };
    loadTheme();
  }, []);

  // Set theme and persist the change
  const setTheme = (name: ThemeName) => {
    setThemeName(name);
    setThemePreference(name);
  };

  // Toggle between light and dark (for backward compatibility)
  const toggleTheme = () => {
    const newTheme = themeName === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  // Memoize theme object to prevent unnecessary re-renders
  const theme = useMemo(() => themes[themeName], [themeName]);
  const isDark = themeName === 'dark' || themeName === 'blackWhite' || themeName === 'halloween';

  const value = useMemo(
    () => ({
      theme,
      themeName,
      isDark,
      setTheme,
      toggleTheme,
    }),
    [theme, themeName, isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
