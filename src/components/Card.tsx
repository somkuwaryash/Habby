import React from 'react';
import { View, Text, StyleSheet, ViewStyle, Platform } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '../hooks/useTheme';

/**
 * Card component props
 */
interface CardProps {
  children: React.ReactNode;
  title?: string;
  style?: ViewStyle;
  onPress?: () => void;
}

/**
 * Reusable Card component for displaying grouped content
 * 
 * Features:
 * - Optional title header
 * - Rounded corners with shadow/elevation
 * - Theme-aware background and text colors
 * - Optional pressable behavior
 * - Flexible content area
 */
export const Card: React.FC<CardProps> = ({ children, title, style, onPress }) => {
  const { theme } = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  };

  const content = (
    <View style={[cardStyle, style]}>
      {title && (
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontSize: theme.typography.sizes.lg,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.sm,
            },
          ]}
        >
          {title}
        </Text>
      )}
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  title: {
    // Base styles, theme-specific styles applied inline
  },
});
