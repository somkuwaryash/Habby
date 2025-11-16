import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

/**
 * Custom hook to access theme context
 * 
 * @returns Theme context containing theme object, isDark flag, and toggleTheme function
 * @throws Error if used outside of ThemeProvider
 * 
 * @example
 * const { theme, isDark, toggleTheme } = useTheme();
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};
