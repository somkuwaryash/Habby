# ⚡ Quick Start

## Run the App

```bash
npx expo start --clear
```

Then:
1. **Close Expo Go** (swipe away)
2. **Reopen Expo Go**
3. **Scan QR code**

## If Something Breaks

```bash
npm run clean
rm -rf .expo node_modules/.cache
npx expo start --clear
```

Then close and reopen Expo Go.

## Design System

### Colors
```
Light: #ffffff bg, #18181b primary
Dark:  #09090b bg, #fafafa primary
```

### Spacing
```
xs: 4px   sm: 8px   md: 16px   lg: 24px   xl: 32px
```

### Typography
```
xs: 12px   sm: 14px   md: 16px   lg: 18px   xl: 24px   xxl: 32px
```

### Components
```
Button:  40px height, 8px radius
Card:    24px padding, 12px radius, 1px border
```

## Common Tasks

### Add Screen
```typescript
// app/newscreen.tsx
import { Layout } from '../src/components/Layout';

export default function NewScreen() {
  return <Layout>{/* content */}</Layout>;
}
```

### Use Theme
```typescript
import { useTheme } from '../src/hooks/useTheme';

const { theme, isDark, toggleTheme } = useTheme();
```

### Create Button
```typescript
<Button
  title="Click Me"
  onPress={() => {}}
  variant="primary"  // primary | secondary | outline
  size="medium"      // small | medium | large
/>
```

### Create Card
```typescript
<Card title="Title">
  <Text>Content</Text>
</Card>
```

## Troubleshooting

**Touch not working?**
- Close and reopen Expo Go (don't just reload!)

**Bundling errors?**
- Run `npm run clean`

**Theme not persisting?**
- Check AsyncStorage permissions

**Navigation broken?**
- Verify gesture-handler is imported first in app/_layout.tsx

## Files to Know

- `src/types/theme.ts` - Colors and design tokens
- `src/components/` - Reusable UI components
- `app/(tabs)/` - Tab screens
- `app/_layout.tsx` - Root navigation

## That's It!

You're ready to build. Check FINAL-SETUP.md for more details.
