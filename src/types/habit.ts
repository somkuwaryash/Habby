/**
 * Habit data models and types
 */

export interface Habit {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon?: string;
  createdAt: string;
  archived: boolean;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  completedAt: string;
  note?: string;
}

/**
 * Validates habit name
 * @param name - The habit name to validate
 * @returns Error message if invalid, null if valid
 */
export const validateHabitName = (name: string): string | null => {
  if (!name || name.trim().length === 0) {
    return 'Habit name is required';
  }
  if (name.length > 50) {
    return 'Habit name must be 50 characters or less';
  }
  return null;
};

/**
 * Validates habit description
 * @param description - The habit description to validate
 * @returns Error message if invalid, null if valid
 */
export const validateHabitDescription = (description?: string): string | null => {
  if (description && description.length > 200) {
    return 'Description must be 200 characters or less';
  }
  return null;
};

/**
 * Generates a UUID v4
 * @returns A unique identifier string
 */
export const generateId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * Full spectrum of colors for habits
 * Organized by color family for easy selection
 */
export const HABIT_COLORS = [
  // Reds & Pinks
  '#FF6B6B', // Coral red
  '#FF5252', // Bright red
  '#E91E63', // Pink
  '#FF4081', // Hot pink
  
  // Oranges
  '#FF6B35', // Coral orange
  '#FF9800', // Orange
  '#FF5722', // Deep orange
  '#FFB84D', // Golden orange
  
  // Yellows & Golds
  '#FFD93D', // Bright yellow
  '#FFC107', // Amber
  '#F5A623', // Gold
  '#FFEB3B', // Yellow
  
  // Greens
  '#4CAF50', // Green
  '#66BB6A', // Light green
  '#00C853', // Bright green
  '#009688', // Teal
  '#26A69A', // Teal green
  
  // Blues
  '#2196F3', // Blue
  '#42A5F5', // Light blue
  '#00BCD4', // Cyan
  '#03A9F4', // Sky blue
  '#3F51B5', // Indigo
  
  // Purples
  '#9C27B0', // Purple
  '#BA68C8', // Light purple
  '#7B1FA2', // Deep purple
  '#673AB7', // Violet
  
  // Browns & Neutrals
  '#8D6E63', // Brown
  '#A1887F', // Light brown
  '#795548', // Deep brown
  '#607D8B', // Blue gray
];
