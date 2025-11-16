# React Native Expo Skeleton

A clean, minimal React Native Expo skeleton template with a clear interface and flexible structure.

## Features

- ✨ **Clean Architecture** - Organized folder structure (components/, screens/, hooks/, services/, utils/)
- 🎨 **Theme System** - Light/dark mode with persistent preference
- 🧩 **Reusable UI Components** - Button, Card, and Layout primitives
- 🧭 **Navigation** - Pre-configured Expo Router with stack and tab navigation
- 📱 **TypeScript** - Full type safety throughout
- 🎯 **State Management** - Lightweight Context API pattern
- 🚀 **Ready to Run** - Install and start developing immediately

## Project Structure

```
/
├── app/                      # Expo Router app directory
│   ├── _layout.tsx          # Root layout with ThemeProvider
│   ├── (tabs)/              # Tab navigator
│   │   ├── _layout.tsx     # Tab configuration
│   │   ├── index.tsx       # Home screen
│   │   ├── profile.tsx     # Profile screen
│   │   └── settings.tsx    # Settings screen
│   └── details.tsx          # Example stack screen
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Layout.tsx
│   ├── context/             # React Context providers
│   │   └── ThemeContext.tsx
│   ├── hooks/               # Custom React hooks
│   │   └── useTheme.ts
│   ├── services/            # External services
│   │   └── storage.ts
│   ├── types/               # TypeScript definitions
│   │   ├── theme.ts
│   │   └── navigation.ts
│   └── utils/               # Utility functions
│       └── colors.ts
└── assets/                  # Images and static files
```

## Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn
- Expo CLI (optional, will be installed automatically)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Run on your preferred platform:

```bash
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

Or scan the QR code with Expo Go app on your physical device.

**Note:** Placeholder app icons and splash screens are included. To regenerate them:
```bash
npm run generate-assets
```

To customize icons, replace the PNG files in the `assets/` directory with your own designs.

## UI Components

### Button

```tsx
import { Button } from '../src/components/Button';

<Button
  title="Click Me"
  onPress={() => console.log('Pressed')}
  variant="primary"  // 'primary' | 'secondary' | 'outline'
  size="medium"      // 'small' | 'medium' | 'large'
/>
```

### Card

```tsx
import { Card } from '../src/components/Card';

<Card title="Card Title">
  <Text>Card content goes here</Text>
</Card>
```

### Layout

```tsx
import { Layout } from '../src/components/Layout';

<Layout>
  <Text>Your screen content</Text>
</Layout>
```

## Theme System

The template includes a complete theme system with light and dark modes:

```tsx
import { useTheme } from '../src/hooks/useTheme';

function MyComponent() {
  const { theme, isDark, toggleTheme } = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>
        Current mode: {isDark ? 'Dark' : 'Light'}
      </Text>
      <Button title="Toggle Theme" onPress={toggleTheme} />
    </View>
  );
}
```

Theme preferences are automatically persisted using AsyncStorage.

## Navigation

The template uses Expo Router for file-based navigation:

```tsx
import { useRouter } from 'expo-router';

function MyScreen() {
  const router = useRouter();
  
  return (
    <Button
      title="Go to Details"
      onPress={() => router.push('/details')}
    />
  );
}
```

## Extending the Template

### Adding a New Screen

1. Create a new file in the `app/` directory:
   - For tab screens: `app/(tabs)/newscreen.tsx`
   - For stack screens: `app/newscreen.tsx`

2. Update the tab layout if adding a tab: `app/(tabs)/_layout.tsx`

### Adding a New Component

1. Create your component in `src/components/`
2. Export it from `src/components/index.ts`
3. Use it throughout your app

### Extending the Theme

Edit `src/types/theme.ts` to add new colors, spacing, or typography values:

```typescript
export const lightTheme: Theme = {
  colors: {
    // Add your custom colors
    customColor: '#FF6B6B',
  },
  // ...
};
```

## Best Practices

- Use the `Layout` component for all screens to ensure consistent spacing and safe areas
- Access theme values through the `useTheme` hook instead of hardcoding colors
- Keep components small and focused (under 200 lines)
- Use TypeScript types for all props and function parameters
- Extract complex logic into custom hooks

## License

MIT
