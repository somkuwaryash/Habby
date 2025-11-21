import 'react-native-gesture-handler';
import { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '../src/context/ThemeContext';
import { useTheme } from '../src/hooks/useTheme';
import { getOnboardingStatus } from '../src/services/storage';

/**
 * Stack Navigator with theme-aware styling and onboarding check
 */
function RootLayoutNav() {
  const { theme } = useTheme();
  const router = useRouter();
  const segments = useSegments();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const hasCompletedOnboarding = await getOnboardingStatus();
      
      // Only redirect if we're not already in the right place
      const inOnboarding = segments[0] === 'onboarding';
      const inTabs = segments[0] === '(tabs)';
      
      if (!hasCompletedOnboarding && !inOnboarding) {
        setTimeout(() => router.replace('/onboarding/welcome'), 100);
      } else if (hasCompletedOnboarding && !inTabs && !inOnboarding) {
        setTimeout(() => router.replace('/(tabs)'), 100);
      }
    } catch (error) {
      console.error('Error checking onboarding:', error);
    } finally {
      setIsReady(true);
    }
  };

  if (!isReady) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen name="onboarding/welcome" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding/track" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding/progress" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="habit-form" 
        options={{ 
          presentation: 'modal',
          title: 'Habit',
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="habit-details" 
        options={{ 
          title: 'Habit Details',
        }} 
      />
    </Stack>
  );
}

/**
 * Root Layout Component
 * Wraps the entire app with ThemeProvider and GestureHandler for proper touch handling
 */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
