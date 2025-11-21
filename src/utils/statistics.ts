/**
 * Statistics calculation utilities for habit tracking
 */

import { HabitEntry } from '../types/habit';
import { HabitStatistics } from '../types/statistics';

/**
 * Formats a date to YYYY-MM-DD string
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Gets date without time component
 */
export const getDateOnly = (dateString: string): string => {
  return dateString.split('T')[0];
};

/**
 * Checks if two dates are the same day
 */
export const isSameDay = (date1: string, date2: string): boolean => {
  return getDateOnly(date1) === getDateOnly(date2);
};

/**
 * Gets the date N days ago
 */
export const getDaysAgo = (days: number): Date => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

/**
 * Calculates the current streak for a habit
 * Counts consecutive days from today backwards
 */
export const calculateCurrentStreak = (entries: HabitEntry[]): number => {
  if (entries.length === 0) return 0;

  // Sort entries by date descending
  const sortedEntries = [...entries].sort((a, b) => 
    new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  // Get unique dates (in case of multiple entries per day)
  const uniqueDates = Array.from(
    new Set(sortedEntries.map(e => getDateOnly(e.completedAt)))
  ).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  let streak = 0;
  const today = formatDate(new Date());
  let checkDate = new Date();

  // Check if completed today or yesterday (to allow for late night tracking)
  const mostRecentDate = uniqueDates[0];
  const daysDiff = Math.floor(
    (new Date(today).getTime() - new Date(mostRecentDate).getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysDiff > 1) {
    return 0; // Streak is broken
  }

  // Count consecutive days
  for (let i = 0; i < uniqueDates.length; i++) {
    const expectedDate = formatDate(checkDate);
    
    if (uniqueDates[i] === expectedDate) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Calculates the longest streak ever for a habit
 */
export const calculateLongestStreak = (entries: HabitEntry[]): number => {
  if (entries.length === 0) return 0;

  // Get unique dates sorted ascending
  const uniqueDates = Array.from(
    new Set(entries.map(e => getDateOnly(e.completedAt)))
  ).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  let longestStreak = 0;
  let currentStreak = 1;

  for (let i = 1; i < uniqueDates.length; i++) {
    const prevDate = new Date(uniqueDates[i - 1]);
    const currDate = new Date(uniqueDates[i]);
    
    const daysDiff = Math.floor(
      (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 1) {
      currentStreak++;
    } else {
      longestStreak = Math.max(longestStreak, currentStreak);
      currentStreak = 1;
    }
  }

  return Math.max(longestStreak, currentStreak);
};

/**
 * Calculates completion rate over the last N days
 */
export const calculateCompletionRate = (
  entries: HabitEntry[],
  days: number = 30
): number => {
  const startDate = getDaysAgo(days - 1);
  const today = new Date();

  // Get unique completion dates in the range
  const completedDates = new Set(
    entries
      .map(e => getDateOnly(e.completedAt))
      .filter(date => {
        const entryDate = new Date(date);
        return entryDate >= startDate && entryDate <= today;
      })
  );

  const completionRate = (completedDates.size / days) * 100;
  return Math.round(completionRate);
};

/**
 * Gets completion history for the last N days
 */
export const getCompletionHistory = (
  entries: HabitEntry[],
  days: number = 30
): { date: string; completed: boolean }[] => {
  const history: { date: string; completed: boolean }[] = [];
  const completedDates = new Set(entries.map(e => getDateOnly(e.completedAt)));

  for (let i = days - 1; i >= 0; i--) {
    const date = getDaysAgo(i);
    const dateString = formatDate(date);
    history.push({
      date: dateString,
      completed: completedDates.has(dateString),
    });
  }

  return history;
};

/**
 * Calculates all statistics for a habit
 */
export const calculateHabitStatistics = (
  habitId: string,
  entries: HabitEntry[]
): HabitStatistics => {
  const habitEntries = entries.filter(e => e.habitId === habitId);

  return {
    habitId,
    currentStreak: calculateCurrentStreak(habitEntries),
    longestStreak: calculateLongestStreak(habitEntries),
    totalCompletions: habitEntries.length,
    completionRate30Days: calculateCompletionRate(habitEntries, 30),
    completionHistory: getCompletionHistory(habitEntries, 30),
  };
};
