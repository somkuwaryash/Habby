import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { Layout } from '../../src/components/Layout';
import { StatCard } from '../../src/components';
import { useTheme } from '../../src/hooks/useTheme';
import { Habit, HabitEntry } from '../../src/types/habit';
import { getHabits, getEntries } from '../../src/services/storage';
import { calculateHabitStatistics } from '../../src/utils/statistics';

/**
 * Statistics Screen
 * Overview of all habits and their performance
 */
export default function StatisticsScreen() {
  const { theme } = useTheme();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [entries, setEntries] = useState<HabitEntry[]>([]);

  const loadData = useCallback(async () => {
    const [loadedHabits, loadedEntries] = await Promise.all([
      getHabits(),
      getEntries(),
    ]);
    setHabits(loadedHabits.filter(h => !h.archived));
    setEntries(loadedEntries);
  }, []);

  // Reload data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  // Calculate overall statistics
  const totalHabits = habits.length;
  const bestStreak = Math.max(
    0,
    ...habits.map(h => {
      const stats = calculateHabitStatistics(h.id, entries);
      return stats.currentStreak;
    })
  );

  const overallCompletionRate = habits.length > 0
    ? Math.round(
        habits.reduce((sum, h) => {
          const stats = calculateHabitStatistics(h.id, entries);
          return sum + stats.completionRate30Days;
        }, 0) / habits.length
      )
    : 0;

  const getMotivationalMessage = (): string => {
    if (habits.length === 0) {
      return "Start your journey by creating your first habit!";
    }
    if (overallCompletionRate >= 80) {
      return "Amazing work! You're crushing it! 🔥";
    }
    if (overallCompletionRate >= 60) {
      return "Great progress! Keep up the momentum! 💪";
    }
    if (overallCompletionRate >= 40) {
      return "You're building consistency! Stay strong! 🌱";
    }
    return "Every day is a new opportunity! 🌟";
  };

  const renderHabitStat = ({ item }: { item: Habit }) => {
    const stats = calculateHabitStatistics(item.id, entries);

    return (
      <View
        style={[
          styles.habitStatCard,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.md,
            marginBottom: theme.spacing.md,
            ...theme.shadows.sm,
          },
        ]}
      >
        <View style={styles.habitStatHeader}>
          <View style={styles.habitStatInfo}>
            {item.icon && (
              <Text style={styles.habitStatIcon}>{item.icon}</Text>
            )}
            <Text
              style={[
                styles.habitStatName,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.md,
                  fontWeight: theme.typography.weights.semibold,
                },
              ]}
            >
              {item.name}
            </Text>
          </View>
          <View
            style={[
              styles.colorIndicator,
              {
                backgroundColor: item.color,
                width: 8,
                height: 8,
                borderRadius: 4,
              },
            ]}
          />
        </View>

        <View style={[styles.habitStatMetrics, { marginTop: theme.spacing.md }]}>
          <View style={styles.metric}>
            <Ionicons name="flame" size={16} color={theme.colors.warning} />
            <Text
              style={[
                styles.metricValue,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.lg,
                  fontWeight: theme.typography.weights.bold,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              {stats.currentStreak}
            </Text>
            <Text
              style={[
                styles.metricLabel,
                {
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              streak
            </Text>
          </View>

          <View style={styles.metric}>
            <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
            <Text
              style={[
                styles.metricValue,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.lg,
                  fontWeight: theme.typography.weights.bold,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              {stats.totalCompletions}
            </Text>
            <Text
              style={[
                styles.metricLabel,
                {
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              total
            </Text>
          </View>

          <View style={styles.metric}>
            <Ionicons name="stats-chart" size={16} color={theme.colors.info} />
            <Text
              style={[
                styles.metricValue,
                {
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.lg,
                  fontWeight: theme.typography.weights.bold,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              {stats.completionRate30Days}%
            </Text>
            <Text
              style={[
                styles.metricLabel,
                {
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              rate
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Layout edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { marginBottom: theme.spacing.lg }]}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.xxl,
                fontWeight: theme.typography.weights.bold,
              },
            ]}
          >
            Statistics
          </Text>
        </View>

        {/* Overview Cards */}
        <View style={[styles.overviewGrid, { marginBottom: theme.spacing.xl, gap: theme.spacing.md }]}>
          <StatCard
            label="Active Habits"
            value={totalHabits}
            icon={<Ionicons name="list" size={24} color={theme.colors.primary} />}
          />
          <StatCard
            label="Best Streak"
            value={bestStreak}
            icon={<Ionicons name="flame" size={24} color={theme.colors.warning} />}
          />
        </View>

        <View style={[styles.overviewGrid, { marginBottom: theme.spacing.lg, gap: theme.spacing.md }]}>
          <StatCard
            label="Overall Rate"
            value={`${overallCompletionRate}%`}
            icon={<Ionicons name="trending-up" size={24} color={theme.colors.success} />}
          />
        </View>

        {/* Motivational Message */}
        <View
          style={[
            styles.messageCard,
            {
              backgroundColor: theme.colors.primary === '#FFFFFF' 
                ? theme.colors.surface 
                : theme.colors.primaryLight,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.lg,
              marginBottom: theme.spacing.xl,
            },
          ]}
        >
          <Text
            style={[
              styles.message,
              {
                color: theme.colors.primary === '#FFFFFF' 
                  ? theme.colors.text 
                  : '#FFFFFF',
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.medium,
                textAlign: 'center',
              },
            ]}
          >
            {getMotivationalMessage()}
          </Text>
        </View>

        {/* Habits List */}
        {habits.length > 0 && (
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
              All Habits
            </Text>
            <FlatList
              data={habits}
              renderItem={renderHabitStat}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {},
  title: {},
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  messageCard: {},
  message: {},
  sectionTitle: {},
  habitStatCard: {},
  habitStatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  habitStatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  habitStatIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  habitStatName: {
    flex: 1,
  },
  colorIndicator: {},
  habitStatMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricValue: {},
  metricLabel: {},
});
