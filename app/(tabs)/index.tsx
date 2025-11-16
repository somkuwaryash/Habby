import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Layout } from '../../src/components/Layout';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/hooks/useTheme';

/**
 * Home Screen
 * Main landing screen demonstrating UI primitives and navigation
 */
export default function HomeScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <Layout>
      <View style={styles.container}>
        {/* Hero Section */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 36,
              fontWeight: theme.typography.weights.bold,
              marginBottom: theme.spacing.xs,
              letterSpacing: -0.5,
            }}
          >
            Welcome
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.md,
              lineHeight: 24,
            }}
          >
            A clean, minimal React Native Expo skeleton
          </Text>
        </View>

        {/* Feature Cards */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <View style={{ marginBottom: theme.spacing.sm }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.lg,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: theme.spacing.xs,
              }}
            >
              ✨ Features
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                lineHeight: 20,
              }}
            >
              Everything you need to start building
            </Text>
          </View>
          
          <View style={{ gap: 12 }}>
            {[
              { icon: '🎨', title: 'Theme System', desc: 'Light & dark mode support' },
              { icon: '🧩', title: 'UI Components', desc: 'Reusable primitives' },
              { icon: '🧭', title: 'Navigation', desc: 'Stack & tab routing' },
              { icon: '⚡', title: 'TypeScript', desc: 'Full type safety' },
            ].map((feature, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>{feature.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontSize: theme.typography.sizes.sm,
                      fontWeight: theme.typography.weights.medium,
                    }}
                  >
                    {feature.title}
                  </Text>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.typography.sizes.xs,
                    }}
                  >
                    {feature.desc}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* CTA Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.medium,
              marginBottom: theme.spacing.sm,
            }}
          >
            Ready to explore?
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
              marginBottom: theme.spacing.md,
              lineHeight: 20,
            }}
          >
            Check out the example screens and toggle the theme in Settings.
          </Text>
          <Button
            title="View Details"
            onPress={() => router.push('/details')}
            variant="primary"
            size="medium"
          />
        </Card>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    // Theme-specific styles applied inline
  },
});
