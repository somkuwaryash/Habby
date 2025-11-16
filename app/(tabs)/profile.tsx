import { View, Text, StyleSheet } from 'react-native';
import { Layout } from '../../src/components/Layout';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/hooks/useTheme';

/**
 * Profile Screen
 * Demonstrates multiple UI primitives working together
 */
export default function ProfileScreen() {
  const { theme } = useTheme();

  return (
    <Layout>
      <View style={styles.container}>
        {/* Profile Header */}
        <View style={{ alignItems: 'center', marginBottom: theme.spacing.xl }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: theme.colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: theme.spacing.md,
            }}
          >
            <Text style={{ fontSize: 32, color: theme.colors.background }}>👤</Text>
          </View>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 24,
              fontWeight: theme.typography.weights.bold,
              marginBottom: 4,
            }}
          >
            John Doe
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.sizes.sm,
            }}
          >
            john.doe@example.com
          </Text>
        </View>

        {/* Info Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.md,
            }}
          >
            Account Information
          </Text>
          
          <View style={{ gap: 16 }}>
            {[
              { label: 'Member Since', value: 'January 2024' },
              { label: 'Account Type', value: 'Premium' },
              { label: 'Status', value: 'Active' },
            ].map((item, index) => (
              <View
                key={index}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: 4,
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

        {/* Actions Card */}
        <Card style={{ marginBottom: theme.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.sizes.md,
              fontWeight: theme.typography.weights.semibold,
              marginBottom: theme.spacing.md,
            }}
          >
            Quick Actions
          </Text>
          
          <View style={{ gap: 8 }}>
            <Button
              title="Edit Profile"
              onPress={() => console.log('Edit profile')}
              variant="primary"
              size="medium"
            />
            <Button
              title="Change Password"
              onPress={() => console.log('Change password')}
              variant="secondary"
              size="medium"
            />
            <Button
              title="Logout"
              onPress={() => console.log('Logout')}
              variant="outline"
              size="medium"
            />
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
