import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import { Button, StatCard } from '../src/components';
import { Habit, HabitEntry } from '../src/types/habit';
import { getHabits, getEntries, deleteHabit } from '../src/services/storage';
import { calculateHabitStatistics } from '../src/utils/statistics';

export default function HabitDetailsScreen() {
  const { theme } = useTheme();
  const params = useLocalSearchParams();
  const habitId = params.habitId as string;

  const [habit, setHabit] = useState<Habit | null>(null);
  const [entries, setEntries] = useState<HabitEntry[]>([]);

  useEffect(() => {
    loadData();
  }, [habitId]);

  const loadData = async () => {
    const [habits, allEntries] = await Promise.all([
      getHabits(),
      getEntries(),
    ]);
    const foundHabit = habits.find(h => h.id === habitId);
    setHabit(foundHabit || null);
    setEntries(allEntries.filter(e => e.habitId === habitId));
  };

  const handleEdit = () => {
    router.push({
      pathname: '/habit-form',
      params: { habitId },
    });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Habit',
      'Are you sure you want to delete this habit? This will remove all completion history.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteHabit(habitId);
            router.back();
          },
        },
      ]
    );
  };

  if (!habit) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.background,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
      >
        <Text style={{ color: theme.colors.textSecondary }}>
          Habit not found
        </Text>
      </View>
    );
  }

  const stats = calculateHabitStatistics(habitId, entries);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { padding: theme.spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { marginBottom: theme.spacing.xl }]}>
          <View style={styles.habitInfo}>
            {habit.icon && (
              <Text style={[styles.habitIcon, { marginBottom: theme.spacing.sm }]}>
                {habit.icon}
              </Text>
            )}
            <Text
              style={[
                styles.habitName,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.xxl,
                  fontWeight: theme.typography.weights.bold,
                  marginBottom: theme.spacing.xs,
                },
              ]}
            >
              {habit.name}
            </Text>
            {habit.description && (
              <Text
                style={[
                  styles.habitDescription,
                  {
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.md,
                    lineHeight: theme.typography.sizes.md * theme.typography.lineHeights.normal,
                  },
                ]}
              >
                {habit.description}
              </Text>
            )}
          </View>
        </View>

        {/* Statistics Cards */}
        <View style={[styles.statsGrid, { marginBottom: theme.spacing.xl, gap: theme.spacing.md }]}>
          <StatCard
            label="Current Streak"
            value={stats.currentStreak}
            icon={<Ionicons name="flame" size={24} color={theme.colors.warning} />}
            color={habit.color}
          />
          <StatCard
            label="Total"
            value={stats.totalCompletions}
            icon={<Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />}
            color={habit.color}
          />
        </View>

        <View style={[styles.statsGrid, { marginBottom: theme.spacing.xl, gap: theme.spacing.md }]}>
          <StatCard
            label="Best Streak"
            value={stats.longestStreak}
            icon={<Ionicons name="trophy" size={24} color={theme.colors.secondary} />}
            color={habit.color}
          />
          <StatCard
            label="30-Day Rate"
            value={`${stats.completionRate30Days}%`}
            icon={<Ionicons name="stats-chart" size={24} color={theme.colors.info} />}
            color={habit.color}
          />
        </View>

        {/* Completion History */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={[
              styles.sectionTitle,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: theme.spacing.md,
              },
            ]}
          >
            Last 30 Days
          </Text>
          <View style={styles.historyGrid}>
            {stats.completionHistory.map((day, index) => (
              <View
                key={index}
                style={[
                  styles.historyDay,
                  {
                    backgroundColor: day.completed
                      ? habit.color
                      : theme.colors.surface,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    borderRadius: theme.borderRadius.sm,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="Edit Habit"
            onPress={handleEdit}
            variant="secondary"
            size="large"
            icon={<Ionicons name="pencil" size={18} color={theme.colors.text} />}
            style={{ marginBottom: theme.spacing.sm }}
          />
          <Button
            title="Delete Habit"
            onPress={handleDelete}
            variant="danger"
            size="large"
            icon={<Ionicons name="trash" size={18} color="#FFFFFF" />}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 40,
  },
  header: {},
  habitInfo: {},
  habitIcon: {
    fontSize: 48,
  },
  habitName: {},
  habitDescription: {},
  statsGrid: {
    flexDirection: 'row',
  },
  sectionTitle: {},
  historyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  historyDay: {
    width: 32,
    height: 32,
  },
  actions: {},
});
