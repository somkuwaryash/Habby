import React, { ReactNode } from 'react';
import { Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator, View, Pressable } from 'react-native';
import { useTheme } from '../hooks/useTheme';

/**
 * Button component props
 */
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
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
  loading = false,
  icon,
  style,
}) => {
  const { theme } = useTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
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

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: theme.colors.primary,
        borderWidth: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      },
      secondary: {
        backgroundColor: theme.colors.surface,
        borderWidth: 0.75,
        borderColor: theme.colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 0.75,
        borderColor: theme.colors.border,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
      danger: {
        backgroundColor: theme.colors.error,
        borderWidth: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled || loading ? 0.5 : 1,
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

    // Determine text color based on background
    // For primary buttons with white/light backgrounds, use black text
    const isPrimaryWithLightBg = variant === 'primary' && 
      (theme.colors.primary === '#FFFFFF' || theme.colors.primary.startsWith('#F'));
    
    const variantStyles: Record<string, TextStyle> = {
      primary: {
        color: isPrimaryWithLightBg ? '#000000' : '#FFFFFF',
      },
      secondary: {
        color: theme.colors.text,
      },
      outline: {
        color: theme.colors.text,
      },
      ghost: {
        color: theme.colors.text,
      },
      danger: {
        color: '#FFFFFF',
      },
    };

    return {
      fontWeight: theme.typography.weights.medium,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getSpinnerColor = (): string => {
    // Match spinner color with text color
    const isPrimaryWithLightBg = variant === 'primary' && 
      (theme.colors.primary === '#FFFFFF' || theme.colors.primary.startsWith('#F'));
    
    if (variant === 'primary') {
      return isPrimaryWithLightBg ? '#000000' : '#FFFFFF';
    }
    if (variant === 'danger') {
      return '#FFFFFF';
    }
    return theme.colors.text;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        getButtonStyle(),
        { opacity: pressed ? 0.7 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getSpinnerColor()} />
      ) : (
        <>
          {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({});
