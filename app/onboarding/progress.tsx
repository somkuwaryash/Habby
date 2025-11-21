import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components';
import { setOnboardingStatus } from '../../src/services/storage';

export default function ProgressScreen() {
  const { theme } = useTheme();

  const handleGetStarted = async () => {
    await setOnboardingStatus(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <View style={styles.content}>
        {/* Hero Icon */}
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: theme.colors.accent,
              marginBottom: theme.spacing.xl,
            },
          ]}
        >
          <Ionicons
            name="flame"
            size={80}
            color="#FFFFFF"
          />
        </View>

        {/* Title */}
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontSize: theme.typography.sizes.xxl,
              fontWeight: theme.typography.weights.bold,
              marginBottom: theme.spacing.md,
            },
          ]}
        >
          View Your Progress
        </Text>

        {/* Description */}
        <Text
          style={[
            styles.description,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.md,
              lineHeight: theme.typography.sizes.md * theme.typography.lineHeights.relaxed,
              marginBottom: theme.spacing.xxl,
            },
          ]}
        >
          Watch your streaks grow and see detailed statistics about your consistency. Stay motivated!
        </Text>
      </View>

      {/* Actions */}
      <View style={[styles.actions, { padding: theme.spacing.lg }]}>
        <Button
          title="Get Started"
          onPress={handleGetStarted}
          variant="primary"
          size="large"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    maxWidth: 320,
  },
  actions: {
    width: '100%',
  },
});
