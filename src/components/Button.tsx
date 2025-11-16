import React from 'react';
import { Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '../hooks/useTheme';

/**
 * Button component props
 */
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
}

/**
 * Reusable Button component with multiple variants and sizes
 * 
 * Features:
 * - Three variants: primary (filled), secondary (subtle), outline (bordered)
 * - Three sizes: small, medium, large
 * - Disabled state with reduced opacity
 * - Theme-aware colors
 * - Press feedback with opacity change
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
}) => {
  const { theme } = useTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    };

    // Size styles - more generous padding
    const sizeStyles: Record<string, ViewStyle> = {
      small: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        height: 36,
      },
      medium: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        height: 40,
      },
      large: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        height: 48,
      },
    };

    // Variant styles - shadcn inspired
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: theme.colors.primary,
      },
      secondary: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.border,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled ? 0.5 : 1,
    };
  };

  const getTextStyle = (): TextStyle => {
    const sizeStyles: Record<string, TextStyle> = {
      small: {
        fontSize: theme.typography.sizes.sm,
        lineHeight: 20,
      },
      medium: {
        fontSize: theme.typography.sizes.sm,
        lineHeight: 20,
      },
      large: {
        fontSize: theme.typography.sizes.md,
        lineHeight: 24,
      },
    };

    const variantStyles: Record<string, TextStyle> = {
      primary: {
        color: theme.colors.background, // Inverted for contrast
      },
      secondary: {
        color: theme.colors.text,
      },
      outline: {
        color: theme.colors.text,
      },
    };

    return {
      fontWeight: theme.typography.weights.medium,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[getButtonStyle(), style]}
    >
      <Text style={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({});
