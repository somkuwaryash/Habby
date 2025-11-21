import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  color,
}) => {
  const { theme } = useTheme();
  const accentColor = color || theme.colors.primary;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.lg,
          ...theme.shadows.sm,
        },
      ]}
    >
      {icon && (
        <View style={[styles.iconContainer, { marginBottom: theme.spacing.sm }]}>
          {icon}
        </View>
      )}
      <Text
        style={[
          styles.value,
          {
            color: accentColor,
            fontSize: theme.typography.sizes.xxl,
            fontWeight: theme.typography.weights.bold,
            marginBottom: theme.spacing.xs,
          },
        ]}
      >
        {value}
      </Text>
      <Text
        style={[
          styles.label,
          {
            color: theme.colors.textSecondary,
            fontSize: theme.typography.sizes.sm,
            fontWeight: theme.typography.weights.medium,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 100,
  },
  iconContainer: {
    alignSelf: 'flex-start',
  },
  value: {
    textAlign: 'left',
  },
  label: {
    textAlign: 'left',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
