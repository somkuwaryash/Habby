import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage service for persisting user preferences
 * Uses AsyncStorage to save and retrieve theme preference
 */

const THEME_KEY = '@app_theme_preference';

/**
 * Retrieves the stored theme preference
 * @returns Promise resolving to 'light', 'dark', or null if not set
 */
export const getThemePreference = async (): Promise<'light' | 'dark' | null> => {
  try {
    const value = await AsyncStorage.getItem(THEME_KEY);
    if (value === 'light' || value === 'dark') {
      return value;
    }
    return null;
  } catch (error) {
    console.error('Error reading theme preference:', error);
    return null;
  }
};

/**
 * Saves the theme preference to storage
 * @param theme - The theme to save ('light' or 'dark')
 */
export const setThemePreference = async (theme: 'light' | 'dark'): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme preference:', error);
  }
};
