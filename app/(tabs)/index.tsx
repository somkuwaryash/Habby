import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HabitCard } from '../../src/components';
import { useTheme } from '../../src/hooks/useTheme';
import { Habit, HabitEntry, generateId } from '../../src/types/habit';
import { getHabits, getEntries, saveEntry, deleteEntry } from '../../src/services/storage';
import { calculateCurrentStreak, formatDate } from '../../src/utils/statistics';

/**
 * Habits List Screen (Home)
 * Main screen displaying all habits with completion tracking
 */
export default function HabitsScreen() {
  const { theme } = useTheme();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [entries, setEntries] = useState<HabitEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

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

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const isHabitCompletedToday = (habitId: string): boolean => {
    const today = formatDate(new Date());
    return entries.some(
      e => e.habitId === habitId && e.completedAt.startsWith(today)
    );
  };

  const toggleHabitCompletion = async (habitId: string) => {
    const today = formatDate(new Date());
    const existingEntry = entries.find(
      e => e.habitId === habitId && e.completedAt.startsWith(today)
    );

    if (existingEntry) {
      // Remove completion
      await deleteEntry(existingEntry.id);
      setEntries(prev => prev.filter(e => e.id !== existingEntry.id));
    } else {
      // Add completion
      const newEntry: HabitEntry = {
        id: generateId(),
        habitId,
        completedAt: new Date().toISOString(),
      };
      await saveEntry(newEntry);
      setEntries(prev => [...prev, newEntry]);
    }
  };

  const getHabitStreak = (habitId: string): number => {
    const habitEntries = entries.filter(e => e.habitId === habitId);
    return calculateCurrentStreak(habitEntries);
  };

  const handleHabitPress = (habit: Habit) => {
    router.push({
      pathname: '/habit-details',
      params: { habitId: habit.id },
    });
  };

  const handleAddHabit = () => {
    router.push('/habit-form');
  };

  const renderHabit = ({ item }: { item: Habit }) => (
    <HabitCard
      habit={item}
      isCompleted={isHabitCompletedToday(item.id)}
      currentStreak={getHabitStreak(item.id)}
      onToggleComplete={() => toggleHabitCompletion(item.id)}
      onPress={() => handleHabitPress(item)}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="leaf-outline"
        size={80}
        color={theme.colors.textTertiary}
        style={{ marginBottom: theme.spacing.lg }}
      />
      <Text
        style={[
          styles.emptyTitle,
          {
            color: theme.colors.text,
            fontSize: theme.typography.sizes.xl,
            fontWeight: theme.typography.weights.semibold,
            marginBottom: theme.spacing.sm,
          },
        ]}
      >
        No habits yet
      </Text>
      <Text
        style={[
          styles.emptyText,
          {
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.md,
          },
        ]}
      >
        Tap the + button to create your first habit
      </Text>
    </View>
  );

  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['top', 'left', 'right']}
    >
      {/* Header */}
      <View style={[styles.header, { 
        paddingHorizontal: theme.spacing.md,
        paddingTop: theme.spacing.md,
        marginBottom: theme.spacing.lg 
      }]}>
        <View>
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
            Habby
          </Text>
          <Text
            style={[
              styles.date,
              {
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                marginTop: theme.spacing.xs,
              },
            ]}
          >
            {dateString}
          </Text>
        </View>
      </View>

      {/* Habits List */}
      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingHorizontal: theme.spacing.md },
          habits.length === 0 && styles.listEmpty,
        ]}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button */}
      <Pressable
        onPress={handleAddHabit}
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: theme.colors.primary,
            ...theme.shadows.lg,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <Ionicons 
          name="add" 
          size={32} 
          color={theme.colors.primary === '#FFFFFF' ? '#000000' : '#FFFFFF'} 
        />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {},
  date: {},
  list: {
    paddingBottom: 80,
  },
  listEmpty: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
