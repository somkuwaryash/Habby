import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../src/hooks/useTheme';
import { Button } from '../src/components';
import {
  Habit,
  generateId,
  validateHabitName,
  validateHabitDescription,
  HABIT_COLORS,
} from '../src/types/habit';
import { getHabits, saveHabit, updateHabit } from '../src/services/storage';

export default function HabitFormScreen() {
  const { theme } = useTheme();
  const params = useLocalSearchParams();
  const habitId = params.habitId as string | undefined;
  const isEditing = !!habitId;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(HABIT_COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [descError, setDescError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadHabit();
    }
  }, [habitId]);

  const loadHabit = async () => {
    const habits = await getHabits();
    const habit = habits.find(h => h.id === habitId);
    if (habit) {
      setName(habit.name);
      setDescription(habit.description || '');
      setSelectedColor(habit.color);
      setSelectedIcon(habit.icon || '');
    }
  };

  const handleSave = async () => {
    // Validate
    const nameValidation = validateHabitName(name);
    const descValidation = validateHabitDescription(description);

    setNameError(nameValidation);
    setDescError(descValidation);

    if (nameValidation || descValidation) {
      return;
    }

    setLoading(true);

    try {
      if (isEditing) {
        // Update existing habit
        await updateHabit(habitId, {
          name: name.trim(),
          description: description.trim() || undefined,
          color: selectedColor,
          icon: selectedIcon || undefined,
        });
      } else {
        // Create new habit
        const newHabit: Habit = {
          id: generateId(),
          name: name.trim(),
          description: description.trim() || undefined,
          color: selectedColor,
          icon: selectedIcon || undefined,
          createdAt: new Date().toISOString(),
          archived: false,
        };
        await saveHabit(newHabit);
      }

      router.back();
    } catch (error) {
      console.error('Error saving habit:', error);
    } finally {
      setLoading(false);
    }
  };

  const EMOJI_OPTIONS = ['🏃', '📚', '💧', '🧘', '🎨', '💪', '🎵', '✍️', '🌱', '☕'];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { padding: theme.spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { marginBottom: theme.spacing.xl }]}>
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
            {isEditing ? 'Edit Habit' : 'New Habit'}
          </Text>
        </View>

        {/* Name Input */}
        <View style={{ marginBottom: theme.spacing.lg }}>
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                marginBottom: theme.spacing.sm,
              },
            ]}
          >
            Habit Name *
          </Text>
          <TextInput
            value={name}
            onChangeText={text => {
              setName(text);
              setNameError(null);
            }}
            placeholder="e.g., Morning Run"
            placeholderTextColor={theme.colors.textTertiary}
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.surface,
                borderColor: nameError ? theme.colors.error : theme.colors.border,
                borderWidth: 1,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
              },
            ]}
            maxLength={50}
          />
          {nameError && (
            <Text
              style={[
                styles.error,
                {
                  color: theme.colors.error,
                  fontSize: theme.typography.sizes.xs,
                  marginTop: theme.spacing.xs,
                },
              ]}
            >
              {nameError}
            </Text>
          )}
        </View>

        {/* Description Input */}
        <View style={{ marginBottom: theme.spacing.lg }}>
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                marginBottom: theme.spacing.sm,
              },
            ]}
          >
            Description (Optional)
          </Text>
          <TextInput
            value={description}
            onChangeText={text => {
              setDescription(text);
              setDescError(null);
            }}
            placeholder="Add a note about this habit..."
            placeholderTextColor={theme.colors.textTertiary}
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: theme.colors.surface,
                borderColor: descError ? theme.colors.error : theme.colors.border,
                borderWidth: 1,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
                minHeight: 80,
              },
            ]}
            multiline
            maxLength={200}
          />
          {descError && (
            <Text
              style={[
                styles.error,
                {
                  color: theme.colors.error,
                  fontSize: theme.typography.sizes.xs,
                  marginTop: theme.spacing.xs,
                },
              ]}
            >
              {descError}
            </Text>
          )}
        </View>

        {/* Color Picker */}
        <View style={{ marginBottom: theme.spacing.lg }}>
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                marginBottom: theme.spacing.sm,
              },
            ]}
          >
            Color
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.colorScroll}
          >
            {HABIT_COLORS.map(color => (
              <Pressable
                key={color}
                onPress={() => setSelectedColor(color)}
                style={[
                  styles.colorOption,
                  {
                    backgroundColor: color,
                    borderWidth: selectedColor === color ? 3 : 0,
                    borderColor: theme.colors.text,
                  },
                ]}
              />
            ))}
          </ScrollView>
        </View>

        {/* Icon Picker */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.typography.sizes.sm,
                fontWeight: theme.typography.weights.medium,
                marginBottom: theme.spacing.sm,
              },
            ]}
          >
            Icon (Optional)
          </Text>
          <View style={styles.iconGrid}>
            {EMOJI_OPTIONS.map(emoji => (
              <Pressable
                key={emoji}
                onPress={() => setSelectedIcon(selectedIcon === emoji ? '' : emoji)}
                style={[
                  styles.iconOption,
                  {
                    backgroundColor: theme.colors.surface,
                    borderWidth: 2,
                    borderColor: selectedIcon === emoji ? selectedColor : theme.colors.border,
                    borderRadius: theme.borderRadius.md,
                  },
                ]}
              >
                <Text style={styles.emoji}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title={isEditing ? 'Save Changes' : 'Create Habit'}
            onPress={handleSave}
            variant="primary"
            size="large"
            loading={loading}
            style={{ marginBottom: theme.spacing.sm }}
          />
          <Button
            title="Cancel"
            onPress={() => router.back()}
            variant="ghost"
            size="large"
            disabled={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  title: {},
  label: {},
  input: {},
  textArea: {
    textAlignVertical: 'top',
  },
  error: {},
  colorScroll: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 4,
  },
  colorOption: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  iconOption: {
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  actions: {},
});
