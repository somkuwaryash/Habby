import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { Checkbox } from './Checkbox';
import { Habit } from '../types/habit';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  currentStreak: number;
  onToggleComplete: () => void;
  onPress: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  isCompleted,
  currentStreak,
  onToggleComplete,
  onPress,
}) => {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.md,
          opacity: pressed ? 0.8 : 1,
          ...theme.shadows.sm,
        },
      ]}
    >
      <View style={styles.content}>
        {/* Left side - Checkbox */}
        <View style={styles.checkboxContainer}>
          <Checkbox
            checked={isCompleted}
            onToggle={onToggleComplete}
            size="lg"
            color={habit.color}
          />
        </View>

        {/* Middle - Habit info */}
        <View style={styles.info}>
          <View style={styles.nameRow}>
            {habit.icon && (
              <Text style={styles.icon}>{habit.icon}</Text>
            )}
            <Text
              style={[
                styles.name,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.lg,
                  fontWeight: theme.typography.weights.semibold,
                },
                isCompleted && styles.completedText,
              ]}
              numberOfLines={1}
            >
              {habit.name}
            </Text>
          </View>
          {habit.description && (
            <Text
              style={[
                styles.description,
                {
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.sm,
                  marginTop: theme.spacing.xs,
                },
              ]}
              numberOfLines={2}
            >
              {habit.description}
            </Text>
          )}
        </View>

        {/* Right side - Streak */}
        {currentStreak > 0 && (
          <View style={styles.streakContainer}>
            <Ionicons
              name="flame"
              size={20}
              color={theme.colors.warning}
            />
            <Text
              style={[
                styles.streak,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.md,
                  fontWeight: theme.typography.weights.bold,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              {currentStreak}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxContainer: {
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
    marginRight: 8,
  },
  name: {
    flex: 1,
  },
  completedText: {
    opacity: 0.6,
  },
  description: {
    lineHeight: 18,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  streak: {
    minWidth: 20,
    textAlign: 'center',
  },
});
