import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { Layout } from '../../src/components/Layout';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/hooks/useTheme';
import { setOnboardingStatus, clearAllData } from '../../src/services/storage';

/**
 * Settings Screen
 * App configuration and data management
 */
export default function SettingsScreen() {
  const { theme, themeName, setTheme } = useTheme();
  const [loading, setLoading] = useState(false);

  const themeOptions = [
    { name: 'light', label: '☀️ Light (Warm)', description: 'Warm coral and peach' },
    { name: 'dark', label: '🌙 Dark (Warm)', description: 'Warm dark brown' },
    { name: 'blackWhite', label: '⚫ Black & White', description: 'Pure OLED contrast' },
    { name: 'halloween', label: '🎃 Halloween', description: 'Spooky orange & purple' },
    { name: 'ocean', label: '🌊 Ocean', description: 'Cool blues and teals' },
    { name: 'forest', label: '🌲 Forest', description: 'Earthy greens' },
    { name: 'sunset', label: '🌅 Sunset', description: 'Warm pinks & oranges' },
  ];

  const handleResetOnboarding = () => {
    Alert.alert(
      'Reset Onboarding',
      'This will show the onboarding screens again on next app launch. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          onPress: async () => {
            await setOnboardingStatus(false);
            Alert.alert('Success', 'Onboarding has been reset. Restart the app to see it again.');
          },
        },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your habits and completion history. This action cannot be undone!',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await clearAllData();
              Alert.alert('Success', 'All habit data has been cleared.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data. Please try again.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const appVersion = Constants.expoConfig?.version || '1.0.0';

  return (
    <Layout edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.xxl,
              fontWeight: theme.typography.weights.bold,
              marginBottom: 4,
            }}
          >
            Settings
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
            }}
          >
            Customize your Habby experience
          </Text>
        </View>

        {/* Appearance Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <View style={{ marginBottom: theme.spacing.md }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: 4,
              }}
            >
              🎨 Appearance
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
              }}
            >
              Choose your preferred theme
            </Text>
          </View>

          <View style={{ gap: 8 }}>
            {themeOptions.map((option) => {
              const isSelected = themeName === option.name;
              // For black & white theme, use inverted colors when selected
              const selectedBg = themeName === 'blackWhite' && isSelected ? '#FFFFFF' : theme.colors.primary;
              const selectedTextColor = themeName === 'blackWhite' && isSelected ? '#000000' : '#FFFFFF';
              const selectedDescColor = themeName === 'blackWhite' && isSelected ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.8)';
              
              return (
                <Pressable
                  key={option.name}
                  onPress={() => setTheme(option.name as any)}
                  style={({ pressed }) => ({
                    padding: 12,
                    backgroundColor: isSelected ? selectedBg : theme.colors.surface,
                    borderRadius: theme.borderRadius.md,
                    borderWidth: 1,
                    borderColor: isSelected ? selectedBg : theme.colors.border,
                    opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <Text
                    style={{
                      color: isSelected ? selectedTextColor : theme.colors.text,
                      fontSize: theme.typography.sizes.sm,
                      fontWeight: theme.typography.weights.medium,
                      marginBottom: 2,
                    }}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={{
                      color: isSelected ? selectedDescColor : theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.xs,
                    }}
                  >
                    {option.description}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        {/* App Information Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.md,
            }}
          >
            ℹ️ App Information
          </Text>

          <View style={{ gap: 12 }}>
            {[
              { label: 'App Name', value: 'Habby' },
              { label: 'Version', value: appVersion },
              { label: 'Build', value: 'Production' },
            ].map((item, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm,
                  }}
                >
                  {item.label}
                </Text>
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.medium,
                  }}
                >
                  {item.value}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Data Management Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.sm,
            }}
          >
            🗂️ Data Management
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              marginBottom: theme.spacing.md,
            }}
          >
            Manage your app data and preferences
          </Text>

          <View style={{ gap: 8 }}>
            <Button
              title="Reset Onboarding"
              onPress={handleResetOnboarding}
              variant="secondary"
              size="medium"
            />
            <Button
              title="Clear All Data"
              onPress={handleClearData}
              variant="danger"
              size="medium"
              loading={loading}
            />
          </View>
        </Card>

        {/* About Habby Card */}
        <Card style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.sm,
            }}
          >
            💡 About Habby
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.relaxed,
            }}
          >
            Habby helps you build better habits, one day at a time. Track your progress, 
            maintain streaks, and stay motivated with detailed statistics.
          </Text>
        </Card>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
