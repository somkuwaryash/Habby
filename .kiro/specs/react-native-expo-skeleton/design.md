# Design Document

## Overview

This design outlines a minimal React Native Expo skeleton template with a clean architecture, reusable UI components, theming system, and pre-configured navigation. The template uses TypeScript throughout and follows React Native best practices while keeping dependencies minimal. State management is handled via React Context API for simplicity and zero additional dependencies.

## Architecture

### Project Structure

```
/
├── app/                      # Expo Router app directory (entry point)
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Layout.tsx
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── hooks/               # Custom React hooks
│   │   └── useTheme.ts
│   ├── services/            # External services (API, storage)
│   │   └── storage.ts
│   ├── utils/               # Utility functions
│   │   └── colors.ts
│   ├── context/             # React Context providers
│   │   └── ThemeContext.tsx
│   └── types/               # TypeScript type definitions
│       ├── navigation.ts
│       └── theme.ts
├── app.json
├── package.json
└── tsconfig.json
```

### Technology Stack

- **React Native**: Core framework (via Expo)
- **Expo**: Development platform and tooling
- **Expo Router**: File-based navigation system (replaces React Navigation setup)
- **TypeScript**: Type safety
- **React Context API**: State management (zero dependencies)
- **AsyncStorage**: Theme persistence (@react-native-async-storage/async-storage)

### Navigation Strategy

Using **Expo Router** for file-based routing, which provides:
- Stack navigation through folder structure
- Tab navigation via `(tabs)` layout
- Type-safe navigation with TypeScript
- Minimal configuration compared to React Navigation

## Components and Interfaces

### UI Primitives

#### Button Component

```typescript
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
}
```

Features:
- Three variants: primary (filled), secondary (subtle), outline (bordered)
- Three sizes with appropriate padding and font sizes
- Disabled state with reduced opacity
- Theme-aware colors
- Pressable with visual feedback

#### Card Component

```typescript
interface CardProps {
  children: React.ReactNode;
  title?: string;
  style?: ViewStyle;
  onPress?: () => void;
}
```

Features:
- Optional title header
- Rounded corners with shadow/elevation
- Theme-aware background and text colors
- Optional pressable behavior
- Flexible content area

#### Layout Component

```typescript
interface LayoutProps {
  children: React.ReactNode;
  style?: ViewStyle;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}
```

Features:
- SafeAreaView wrapper for notch/status bar handling
- Consistent padding and background
- Theme-aware background color
- Optional edge insets control

### Theme System

#### Theme Type Definition

```typescript
interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    sizes: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
      xxl: number;
    };
    weights: {
      regular: '400';
      medium: '500';
      semibold: '600';
      bold: '700';
    };
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
}
```

#### Theme Context

```typescript
interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}
```

The ThemeContext provides:
- Current theme object (light or dark)
- Boolean flag for dark mode state
- Toggle function to switch themes
- Automatic persistence via AsyncStorage

### Navigation Structure

Using Expo Router file-based structure:

```
app/
├── _layout.tsx              # Root layout with ThemeProvider
├── (tabs)/                  # Tab navigator group
│   ├── _layout.tsx         # Tab layout configuration
│   ├── index.tsx           # Home tab (/)
│   ├── profile.tsx         # Profile tab (/profile)
│   └── settings.tsx        # Settings tab (/settings)
└── details.tsx             # Stack screen example (/details)
```

Navigation features:
- Type-safe routing with `href` prop
- Automatic deep linking
- Tab bar with icons and labels
- Theme-aware tab bar styling

## Data Models

### Theme Preference Storage

```typescript
interface StorageService {
  getThemePreference(): Promise<'light' | 'dark' | null>;
  setThemePreference(theme: 'light' | 'dark'): Promise<void>;
}
```

Storage implementation:
- Uses AsyncStorage for persistence
- Stores theme as 'light' or 'dark' string
- Returns null if no preference stored (defaults to system)
- Handles errors gracefully

## Error Handling

### Storage Errors

- Wrap AsyncStorage calls in try-catch blocks
- Log errors to console in development
- Fallback to default theme if storage fails
- Don't block app initialization on storage errors

### Navigation Errors

- Expo Router handles invalid routes automatically
- Type system prevents invalid navigation parameters
- 404 screen can be added via `+not-found.tsx`

### Component Errors

- Use TypeScript for compile-time error prevention
- Provide sensible defaults for optional props
- Validate required props at runtime in development mode

## Testing Strategy

### Component Testing Focus

- Button: Verify press handlers, variants, and disabled state
- Card: Test optional title and press behavior
- Layout: Verify SafeAreaView integration
- Theme switching: Confirm colors update across components

### Testing Approach

- Focus on core functionality only
- Test user interactions (button presses, theme toggle)
- Verify theme persistence across app restarts
- Test navigation between screens

### Manual Testing

- Run on iOS simulator
- Run on Android emulator
- Test light/dark theme switching
- Verify navigation flows
- Check SafeArea on devices with notches

## Implementation Notes

### Minimal Dependencies

Core dependencies only:
- `expo` - Framework
- `expo-router` - Navigation
- `react-native-safe-area-context` - Safe area handling (included with Expo)
- `@react-native-async-storage/async-storage` - Storage
- `@expo/vector-icons` - Icons for tabs (included with Expo)

### Code Style

- Use functional components with hooks
- Prefer const over let
- Use explicit return types for functions
- Keep components under 200 lines
- Extract complex logic to custom hooks
- Use meaningful variable names

### Performance Considerations

- Memoize theme object to prevent unnecessary re-renders
- Use React.memo for UI primitives if needed
- Avoid inline function definitions in render
- Keep navigation structure flat when possible

### Extensibility

The template is designed to be extended:
- Add new screens by creating files in `app/` directory
- Add new UI primitives in `components/` folder
- Extend theme with additional colors or values
- Add new context providers in `context/` folder
- Create custom hooks for reusable logic
