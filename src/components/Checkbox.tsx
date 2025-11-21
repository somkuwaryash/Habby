import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';

interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  animated?: boolean;
}

const SIZES = {
  sm: 24,
  md: 32,
  lg: 40,
};

const ICON_SIZES = {
  sm: 16,
  md: 20,
  lg: 28,
};

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onToggle,
  size = 'md',
  color,
}) => {
  const { theme } = useTheme();

  const boxSize = SIZES[size];
  const iconSize = ICON_SIZES[size];
  const checkColor = color || theme.colors.primary;

  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed ? 0.7 : 1 },
      ]}
      accessible={true}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View
        style={[
          styles.checkbox,
          {
            width: boxSize,
            height: boxSize,
            borderRadius: theme.borderRadius.sm,
            borderColor: checked ? checkColor : theme.colors.border,
            backgroundColor: checked ? checkColor : 'transparent',
            borderWidth: checked ? 0 : 2,
          },
        ]}
      >
        {checked && (
          <Ionicons
            name="checkmark"
            size={iconSize}
            color="#FFFFFF"
          />
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
  },
  checkbox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
