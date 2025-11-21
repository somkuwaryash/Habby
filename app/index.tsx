import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { getOnboardingStatus } from '../src/services/storage';
import { useTheme } from '../src/hooks/useTheme';

export default function Index() {
  const router = useRouter();
  const { theme } = useTheme();

  useEffect(() => {
    checkAndRedirect();
  }, []);

  const checkAndRedirect = async () => {
    try {
      const hasCompletedOnboarding = await getOnboardingStatus();
      
      if (hasCompletedOnboarding) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding/welcome');
      }
    } catch (error) {
      console.error('Error checking onboarding:', error);
      // Default to onboarding on error
      router.replace('/onboarding/welcome');
    }
  };

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center',
      backgroundColor: theme.colors.background 
    }}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}
