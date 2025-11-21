/**
 * Statistics data models
 */

export interface HabitStatistics {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate30Days: number;
  completionHistory: {
    date: string;
    completed: boolean;
  }[];
}
