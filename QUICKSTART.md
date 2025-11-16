# Quick Start Guide

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or press `i` for iOS simulator
   - Or press `a` for Android emulator
   - Or press `w` for web browser

**Note:** The template includes placeholder app icons. Customize them by replacing files in `assets/` or regenerate with `npm run generate-assets`.

## What's Included

✅ **3 Tab Screens:**
- Home - Welcome screen with navigation example
- Profile - User profile with multiple cards
- Settings - Theme toggle demonstration

✅ **1 Stack Screen:**
- Details - Example of stack navigation

✅ **3 UI Components:**
- Button (3 variants, 3 sizes)
- Card (with optional title and press)
- Layout (SafeArea wrapper)

✅ **Theme System:**
- Light & Dark modes
- Persistent preference
- Easy to customize

## First Steps

1. **Try the theme toggle:**
   - Navigate to Settings tab
   - Press "Switch to Dark/Light Mode"
   - Notice the theme persists when you reload

2. **Test navigation:**
   - On Home screen, press "View Details Example"
   - Use the back button or navigation buttons
   - Navigate between tabs

3. **Customize the theme:**
   - Edit `src/types/theme.ts`
   - Change colors, spacing, or typography
   - See changes immediately with hot reload

4. **Add a new screen:**
   - Create `app/(tabs)/newscreen.tsx`
   - Add tab configuration in `app/(tabs)/_layout.tsx`
   - Use Layout, Card, and Button components

## Project Structure

```
app/              → Screens (Expo Router)
src/
  components/     → Reusable UI (Button, Card, Layout)
  context/        → Theme context & provider
  hooks/          → useTheme hook
  services/       → AsyncStorage for persistence
  types/          → TypeScript definitions
  utils/          → Helper functions
```

## Common Tasks

### Add a new color to theme:
```typescript
// src/types/theme.ts
export const lightTheme: Theme = {
  colors: {
    // ... existing colors
    accent: '#FF6B6B',
  },
};
```

### Create a new component:
```typescript
// src/components/MyComponent.tsx
import { useTheme } from '../hooks/useTheme';

export const MyComponent = () => {
  const { theme } = useTheme();
  return <View style={{ backgroundColor: theme.colors.surface }} />;
};
```

### Navigate programmatically:
```typescript
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/details');
router.back();
```

## Troubleshooting

**Metro bundler issues?**
```bash
npm start -- --clear
```

**TypeScript errors?**
- Make sure dependencies are installed: `npm install`
- Restart your editor/IDE

**Theme not persisting?**
- Check that AsyncStorage is properly installed
- Clear app data and try again

## Next Steps

- Add your own screens and components
- Customize the theme colors
- Add API integration in `src/services/`
- Create custom hooks in `src/hooks/`
- Build your app! 🚀
