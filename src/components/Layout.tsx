import React from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';

/**
 * Layout component props
 */
interface LayoutProps {
  children: React.ReactNode;
  style?: ViewStyle;
  edges?: Edge[];
  scrollEnabled?: boolean;
}

/**
 * Layout component for consistent screen structure
 * 
 * Features:
 * - SafeAreaView wrapper for notch/status bar handling
 * - ScrollView for scrollable content
 * - Consistent padding and background
 * - Theme-aware background color
 * - Optional edge insets control
 */
export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  style,
  edges = ['top', 'bottom', 'left', 'right'],
  scrollEnabled = true,
}) => {
  const { theme } = useTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.md },
          style,
        ]}
        scrollEnabled={scrollEnabled}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});
