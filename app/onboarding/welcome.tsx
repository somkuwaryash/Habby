import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components';
import { setOnboardingStatus } from '../../src/services/storage';

export default function WelcomeScreen() {
  const { theme } = useTheme();

  const handleNext = () => {
    router.push('/onboarding/track');
  };

  const handleSkip = async () => {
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
              backgroundColor: theme.colors.primaryLight,
              marginBottom: theme.spacing.xl,
            },
          ]}
        >
          <Ionicons
            name="checkmark-circle"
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
              fontSize: theme.typography.sizes.xxxl,
              fontWeight: theme.typography.weights.bold,
              marginBottom: theme.spacing.md,
            },
          ]}
        >
          Welcome to Habby
        </Text>

        {/* Subtitle */}
        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.lg,
              lineHeight: theme.typography.sizes.lg * theme.typography.lineHeights.relaxed,
              marginBottom: theme.spacing.xxl,
            },
          ]}
        >
          Build better habits, one day at a time
        </Text>
      </View>

      {/* Actions */}
      <View style={[styles.actions, { padding: theme.spacing.lg }]}>
        <Button
          title="Get Started"
          onPress={handleNext}
          variant="primary"
          size="large"
          style={{ marginBottom: theme.spacing.md }}
        />
        <Button
          title="Skip"
          onPress={handleSkip}
          variant="ghost"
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
  subtitle: {
    textAlign: 'center',
    maxWidth: 300,
  },
  actions: {
    width: '100%',
  },
});
