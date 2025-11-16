import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Layout } from '../src/components/Layout';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { useTheme } from '../src/hooks/useTheme';

/**
 * Details Screen
 * Example of stack navigation screen
 * Demonstrates navigation between stack and tab screens
 */
export default function DetailsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  return (
    <Layout>
      <View style={styles.container}>
        {/* Header */}
        <View style={{ marginBottom: theme.spacing.xl }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 28,
              fontWeight: theme.typography.weights.bold,
              marginBottom: 4,
            }}
          >
            Details
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
            }}
          >
            Stack navigation example
          </Text>
        </View>

        {/* Info Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <View style={{ marginBottom: theme.spacing.md }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.sizes.md,
                fontWeight: theme.typography.weights.semibold,
                marginBottom: 8,
              }}
            >
              📱 Stack Navigation
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.sizes.sm,
                lineHeight: 20,
              }}
            >
              This screen sits outside the tab navigator and can be accessed from any tab.
              It demonstrates stack-based navigation with a header and back button.
            </Text>
          </View>

          {params.id && (
            <View
              style={{
                padding: 12,
                backgroundColor: theme.colors.background,
                borderRadius: theme.borderRadius.md,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            >
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  marginBottom: 4,
                }}
              >
                Route Parameters
              </Text>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                }}
              >
                ID: {params.id}
              </Text>
              {params.title && (
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.medium,
                  }}
                >
                  Title: {params.title}
                </Text>
              )}
            </View>
          )}
        </Card>

        {/* Navigation Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.md,
            }}
          >
            🧭 Navigation Options
          </Text>

          <View style={{ gap: 8 }}>
            <Button
              title="← Go Back"
              onPress={() => router.back()}
              variant="primary"
              size="medium"
            />

            <Button
              title="Home"
              onPress={() => router.push('/')}
              variant="secondary"
              size="medium"
            />

            <Button
              title="Settings"
              onPress={() => router.push('/settings')}
              variant="outline"
              size="medium"
            />
          </View>
        </Card>

        {/* Tip Card */}
        <Card>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            <Text style={{ fontSize: 20, marginRight: 12 }}>💡</Text>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                  marginBottom: 4,
                }}
              >
                Pro Tip
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                  lineHeight: 18,
                }}
              >
                Stack screens appear with a header and back button by default. Customize this
                behavior in the root layout configuration.
              </Text>
            </View>
          </View>
        </Card>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
