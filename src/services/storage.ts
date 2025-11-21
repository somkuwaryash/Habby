import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage service for persisting user preferences and habit data
 * Uses AsyncStorage to save and retrieve theme preference, habits, and entries
 */

// Storage keys
const THEME_KEY = '@app_theme_preference';
const HABITS_KEY = '@habby:habits';
const ENTRIES_KEY = '@habby:entries';
const ONBOARDING_KEY = '@habby:onboarding_completed';

/**
 * Retrieves the stored theme preference
 * @returns Promise resolving to theme name or null if not set
 */
export const getThemePreference = async (): Promise<string | null> => {
  try {
    const value = await AsyncStorage.getItem(THEME_KEY);
    return value;
  } catch (error) {
    console.error('Error reading theme preference:', error);
    return null;
  }
};

/**
 * Saves the theme preference to storage
 * @param theme - The theme name to save
 */
export const setThemePreference = async (theme: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme preference:', error);
  }
};

// Habit Management

/**
 * Retrieves all habits from storage
 * @returns Promise resolving to array of habits
 */
export const getHabits = async (): Promise<any[]> => {
  try {
    const value = await AsyncStorage.getItem(HABITS_KEY);
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error reading habits:', error);
    return [];
  }
};

/**
 * Saves a new habit to storage
 * @param habit - The habit object to save
 */
export const saveHabit = async (habit: any): Promise<void> => {
  try {
    const habits = await getHabits();
    habits.push(habit);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habit:', error);
    throw new Error('Failed to save habit');
  }
};

/**
 * Updates an existing habit in storage
 * @param id - The habit ID to update
 * @param updates - Partial habit object with fields to update
 */
export const updateHabit = async (id: string, updates: any): Promise<void> => {
  try {
    const habits = await getHabits();
    const index = habits.findIndex(h => h.id === id);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updates };
      await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    }
  } catch (error) {
    console.error('Error updating habit:', error);
    throw new Error('Failed to update habit');
  }
};

/**
 * Deletes a habit from storage
 * @param id - The habit ID to delete
 */
export const deleteHabit = async (id: string): Promise<void> => {
  try {
    const habits = await getHabits();
    const filtered = habits.filter(h => h.id !== id);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(filtered));
    
    // Also delete all entries for this habit
    const entries = await getEntries();
    const filteredEntries = entries.filter(e => e.habitId !== id);
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(filteredEntries));
  } catch (error) {
    console.error('Error deleting habit:', error);
    throw new Error('Failed to delete habit');
  }
};

// Habit Entry Management

/**
 * Retrieves habit entries from storage
 * @param habitId - Optional habit ID to filter entries
 * @returns Promise resolving to array of entries
 */
export const getEntries = async (habitId?: string): Promise<any[]> => {
  try {
    const value = await AsyncStorage.getItem(ENTRIES_KEY);
    const entries = value ? JSON.parse(value) : [];
    return habitId ? entries.filter((e: any) => e.habitId === habitId) : entries;
  } catch (error) {
    console.error('Error reading entries:', error);
    return [];
  }
};

/**
 * Saves a new habit entry to storage
 * @param entry - The entry object to save
 */
export const saveEntry = async (entry: any): Promise<void> => {
  try {
    const entries = await getEntries();
    entries.push(entry);
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving entry:', error);
    throw new Error('Failed to save entry');
  }
};

/**
 * Deletes a habit entry from storage
 * @param id - The entry ID to delete
 */
export const deleteEntry = async (id: string): Promise<void> => {
  try {
    const entries = await getEntries();
    const filtered = entries.filter(e => e.id !== id);
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting entry:', error);
    throw new Error('Failed to delete entry');
  }
};

/**
 * Retrieves entries for a specific date
 * @param date - ISO date string (YYYY-MM-DD)
 * @returns Promise resolving to array of entries for that date
 */
export const getEntriesForDate = async (date: string): Promise<any[]> => {
  try {
    const entries = await getEntries();
    return entries.filter(e => e.completedAt.startsWith(date));
  } catch (error) {
    console.error('Error reading entries for date:', error);
    return [];
  }
};

// Onboarding Management

/**
 * Retrieves the onboarding completion status
 * @returns Promise resolving to boolean indicating if onboarding is complete
 */
export const getOnboardingStatus = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_KEY);
    return value === 'true';
  } catch (error) {
    console.error('Error reading onboarding status:', error);
    return false;
  }
};

/**
 * Sets the onboarding completion status
 * @param completed - Boolean indicating if onboarding is complete
 */
export const setOnboardingStatus = async (completed: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, completed.toString());
  } catch (error) {
    console.error('Error saving onboarding status:', error);
  }
};

// Utility Functions

/**
 * Clears all habit data from storage
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([HABITS_KEY, ENTRIES_KEY]);
  } catch (error) {
    console.error('Error clearing data:', error);
    throw new Error('Failed to clear data');
  }
};
