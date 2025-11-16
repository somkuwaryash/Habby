import { View, Text, StyleSheet } from 'react-native';
import { Layout } from '../../src/components/Layout';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/hooks/useTheme';

/**
 * Settings Screen
 * Demonstrates state management with theme context
 */
export default function SettingsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();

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
            Settings
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
            }}
          >
            Customize your experience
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

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 12,
              backgroundColor: theme.colors.background,
              borderRadius: theme.borderRadius.md,
              borderWidth: 1,
              borderColor: theme.colors.border,
              marginBottom: theme.spacing.md,
            }}
          >
            <View>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: theme.typography.sizes.sm,
                  fontWeight: theme.typography.weights.medium,
                }}
              >
                {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.typography.sizes.xs,
                }}
              >
                Currently active
              </Text>
            </View>
          </View>

          <Button
            title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            onPress={toggleTheme}
            variant="primary"
            size="medium"
          />
        </Card>

        {/* About Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.md,
            }}
          >
            ℹ️ About
          </Text>

          <View style={{ gap: 12 }}>
            {[
              { label: 'Version', value: '1.0.0' },
              { label: 'Template', value: 'Expo Skeleton' },
              { label: 'Framework', value: 'React Native' },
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

        {/* Info Card */}
        <Card>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.xs,
              textAlign: 'center',
              lineHeight: 18,
            }}
          >
            Theme preference is automatically saved and will persist across app restarts.
          </Text>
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
