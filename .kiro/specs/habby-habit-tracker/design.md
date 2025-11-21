# Habby - Design Document

## Overview

Habby is a React Native habit tracking application built with Expo Router that transforms the existing skeleton app into a warm, friendly habit logger. The app uses a warm color palette (oranges, corals, peaches) to create an encouraging atmosphere that motivates users to build positive habits. The design leverages the existing theme infrastructure while extending it with habit-specific features including onboarding, habit management, statistics tracking, and data persistence.

### Key Design Principles

1. **Warmth & Encouragement**: Use warm colors and friendly language to create a positive, motivating experience
2. **Simplicity First**: Focus on core habit tracking without overwhelming users with features
3. **Visual Feedback**: Provide immediate, satisfying feedback for habit completions
4. **Data Integrity**: Ensure all habit data persists reliably across sessions
5. **Progressive Disclosure**: Show statistics and details only when users need them

## Architecture

### Application Structure

```
Habby App
├── Onboarding Flow (First Launch)
│   └── 3 Screens → Storage → Main App
├── Main Navigation (Tab-based)
│   ├── Habits (Home)
│   ├── Statistics
│   └── Settings
├── Modal Screens
│   ├── Add/Edit Habit
│   └── Habit Details
└── Theme System (Light/Dark with Warm Colors)
```

### Navigation Flow

```mermaid
graph TD
    A[App Launch] --> B{First Time?}
    B -->|Yes| C[Onboarding Screen 1]
    B -->|No| D[Habits List]
    C --> E[Onboarding Screen 2]
    E --> F[Onboarding Screen 3]
    F --> D
    D --> G[Add Habit Modal]
    D --> H[Habit Details]
    D --> I[Statistics Tab]
    D --> J[Settings Tab]
    H --> K[Edit Habit Modal]
    J --> L[Theme Toggle]
    J --> M[Reset Onboarding]
    J --> N[Clear Data]
```

### Data Flow

```mermaid
graph LR
    A[User Action] --> B[React State]
    B --> C[Storage Service]
    C --> D[AsyncStorage]
    D --> C
    C --> B
    B --> E[UI Update]
```

## Components and Interfaces

### Core Data Models

#### Habit Model
```typescript
interface Habit {
  id: string;                    // UUID
  name: string;                  // Max 50 characters
  description?: string;          // Optional, max 200 characters
  color: string;                 // Hex color from warm palette
  icon?: string;                 // Optional emoji or icon name
  createdAt: string;             // ISO date string
  archived: boolean;             // Soft delete flag
}
```

#### HabitEntry Model
```typescript
interface HabitEntry {
  id: string;                    // UUID
  habitId: string;               // Foreign key to Habit
  completedAt: string;           // ISO date string (date only, no time)
  note?: string;                 // Optional note for this completion
}
```

#### Statistics Model (Computed)
```typescript
interface HabitStatistics {
  habitId: string;
  currentStreak: number;         // Consecutive days completed
  longestStreak: number;         // Best streak ever
  totalCompletions: number;      // All-time count
  completionRate30Days: number;  // Percentage (0-100)
  completionHistory: {           // Last 30 days
    date: string;
    completed: boolean;
  }[];
}
```

### Screen Components

#### 1. Onboarding Screens

**OnboardingScreen1.tsx** - Welcome
- Hero illustration/animation
- "Welcome to Habby" heading
- Brief tagline: "Build better habits, one day at a time"
- "Next" and "Skip" buttons

**OnboardingScreen2.tsx** - Track Habits
- Illustration showing habit list
- Explanation of creating and tracking habits
- "Next" and "Skip" buttons

**OnboardingScreen3.tsx** - View Progress
- Illustration showing statistics
- Explanation of streaks and insights
- "Get Started" button

**Technical Details:**
- Use `react-native-reanimated` for smooth transitions
- Swipeable with gesture handler
- Store completion in AsyncStorage key: `@habby:onboarding_completed`

#### 2. Habits List Screen (Home)

**HabitsScreen.tsx**
- Header with app name and date
- Floating action button (FAB) to add habit
- FlatList of HabitCard components
- Empty state with encouraging message
- Pull-to-refresh functionality

**HabitCard.tsx**
- Habit name and icon
- Completion checkbox (large, satisfying tap target)
- Mini stats preview (current streak)
- Swipe actions: Edit, Delete
- Tap to view details
- Animated completion with confetti/celebration effect

#### 3. Habit Details Screen

**HabitDetailsScreen.tsx**
- Habit name and description (editable)
- Large statistics display
  - Current streak with flame icon
  - Total completions
  - 30-day completion rate
- Calendar/grid view of last 30 days
- History list of recent completions
- Edit and Delete buttons

#### 4. Add/Edit Habit Modal

**HabitFormModal.tsx**
- Text input for name (required)
- Text area for description (optional)
- Color picker (warm palette presets)
- Icon/emoji picker (optional)
- Save and Cancel buttons
- Validation feedback

#### 5. Statistics Screen

**StatisticsScreen.tsx**
- Overview cards:
  - Total active habits
  - Overall completion rate
  - Best current streak
- List of all habits with their stats
- Filter/sort options
- Motivational messages based on performance

#### 6. Settings Screen

**SettingsScreen.tsx**
- Theme toggle (Light/Dark)
- App information section
  - Version number
  - About Habby
- Data management section
  - Reset onboarding
  - Clear all data (with confirmation)
- Links section (optional)
  - Rate the app
  - Share with friends

### Reusable UI Components

#### Button Component (Enhanced)
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  onPress: () => void;
  children: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
}
```

#### Card Component (Enhanced)
```typescript
interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: keyof Theme['spacing'];
}
```

#### Checkbox Component (New)
```typescript
interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  animated?: boolean;
}
```

#### Modal Component (New)
```typescript
interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}
```

#### StatCard Component (New)
```typescript
interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  color?: string;
  trend?: 'up' | 'down' | 'neutral';
}
```

## Data Models

### Storage Schema

#### AsyncStorage Keys
```typescript
const STORAGE_KEYS = {
  HABITS: '@habby:habits',
  ENTRIES: '@habby:entries',
  ONBOARDING: '@habby:onboarding_completed',
  THEME: '@habby:theme',
  APP_VERSION: '@habby:app_version',
} as const;
```

#### Storage Service Interface
```typescript
interface StorageService {
  // Habits
  getHabits(): Promise<Habit[]>;
  saveHabit(habit: Habit): Promise<void>;
  updateHabit(id: string, updates: Partial<Habit>): Promise<void>;
  deleteHabit(id: string): Promise<void>;
  
  // Entries
  getEntries(habitId?: string): Promise<HabitEntry[]>;
  saveEntry(entry: HabitEntry): Promise<void>;
  deleteEntry(id: string): Promise<void>;
  getEntriesForDate(date: string): Promise<HabitEntry[]>;
  
  // Preferences
  getOnboardingStatus(): Promise<boolean>;
  setOnboardingStatus(completed: boolean): Promise<void>;
  getThemePreference(): Promise<'light' | 'dark' | null>;
  setThemePreference(theme: 'light' | 'dark'): Promise<void>;
  
  // Utilities
  clearAllData(): Promise<void>;
  exportData(): Promise<string>;
  importData(data: string): Promise<void>;
}
```

### Statistics Calculation Logic

#### Current Streak Algorithm
```typescript
function calculateCurrentStreak(entries: HabitEntry[]): number {
  // Sort entries by date descending
  // Start from today
  // Count consecutive days backwards
  // Break on first missing day
  // Return count
}
```

#### Completion Rate Algorithm
```typescript
function calculateCompletionRate(
  entries: HabitEntry[],
  startDate: Date,
  endDate: Date
): number {
  // Count days in range
  // Count completed days
  // Return (completed / total) * 100
}
```

## Theme System

### Warm Color Palette

#### Light Mode Colors
```typescript
const warmLightTheme = {
  colors: {
    // Primary warm colors
    primary: '#FF6B35',        // Vibrant coral-orange
    primaryLight: '#FF8C61',   // Lighter coral
    primaryDark: '#E85A2A',    // Darker coral
    
    // Secondary warm colors
    secondary: '#FFB84D',      // Warm golden yellow
    secondaryLight: '#FFC870', // Light gold
    secondaryDark: '#F5A623',  // Deep gold
    
    // Accent colors
    accent: '#FF9F80',         // Soft peach
    accentLight: '#FFB399',    // Light peach
    
    // Neutral warm tones
    background: '#FFF8F3',     // Warm white
    surface: '#FFFFFF',        // Pure white
    surfaceElevated: '#FFFFFF',
    
    // Text colors
    text: '#2D1B12',           // Warm dark brown
    textSecondary: '#8B6F5C',  // Muted brown
    textTertiary: '#B8A094',   // Light brown
    
    // Semantic colors
    success: '#4CAF50',        // Green for completions
    error: '#F44336',          // Red for deletions
    warning: '#FF9800',        // Orange for warnings
    info: '#2196F3',           // Blue for info
    
    // UI elements
    border: '#F5E6DC',         // Warm light border
    divider: '#F5E6DC',
    shadow: 'rgba(255, 107, 53, 0.1)',
  },
  // ... spacing, typography, borderRadius from existing theme
};
```

#### Dark Mode Colors
```typescript
const warmDarkTheme = {
  colors: {
    // Primary warm colors (adjusted for dark mode)
    primary: '#FF8C61',        // Softer coral for dark
    primaryLight: '#FFB399',   // Light coral
    primaryDark: '#FF6B35',    // Vibrant coral
    
    // Secondary warm colors
    secondary: '#FFB84D',      // Warm golden yellow
    secondaryLight: '#FFC870', // Light gold
    secondaryDark: '#F5A623',  // Deep gold
    
    // Accent colors
    accent: '#FF9F80',         // Soft peach
    accentLight: '#FFB399',    // Light peach
    
    // Neutral warm tones
    background: '#1A1410',     // Warm dark brown
    surface: '#2D1F18',        // Elevated warm brown
    surfaceElevated: '#3D2F28',
    
    // Text colors
    text: '#FFF8F3',           // Warm white
    textSecondary: '#D4C4B8',  // Muted warm gray
    textTertiary: '#9B8B7E',   // Darker warm gray
    
    // Semantic colors (slightly muted for dark mode)
    success: '#66BB6A',        // Softer green
    error: '#EF5350',          // Softer red
    warning: '#FFA726',        // Softer orange
    info: '#42A5F5',           // Softer blue
    
    // UI elements
    border: '#3D2F28',         // Warm dark border
    divider: '#3D2F28',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
  // ... spacing, typography, borderRadius from existing theme
};
```

### Typography

```typescript
const typography = {
  fonts: {
    regular: 'System',         // Use system font for reliability
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,                  // For hero text
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};
```

### Spacing & Layout

```typescript
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,                  // For circular elements
};

const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
};
```

## Error Handling

### Error Categories

1. **Storage Errors**
   - AsyncStorage read/write failures
   - Data corruption
   - Quota exceeded

2. **Validation Errors**
   - Empty habit name
   - Invalid date formats
   - Duplicate entries

3. **State Errors**
   - Race conditions in concurrent updates
   - Stale data references

### Error Handling Strategy

```typescript
class HabbyError extends Error {
  constructor(
    message: string,
    public code: string,
    public recoverable: boolean = true
  ) {
    super(message);
  }
}

// Error codes
const ERROR_CODES = {
  STORAGE_READ_FAILED: 'STORAGE_READ_FAILED',
  STORAGE_WRITE_FAILED: 'STORAGE_WRITE_FAILED',
  VALIDATION_FAILED: 'VALIDATION_FAILED',
  HABIT_NOT_FOUND: 'HABIT_NOT_FOUND',
  ENTRY_NOT_FOUND: 'ENTRY_NOT_FOUND',
} as const;
```

### User-Facing Error Messages

- Storage errors: "Oops! We couldn't save that. Please try again."
- Validation errors: Inline feedback with specific guidance
- Network errors (future): "You're offline. Changes will sync when you're back online."
- Generic errors: "Something went wrong. Please try again."

### Error Recovery

1. **Automatic Retry**: For transient storage errors (max 3 attempts)
2. **Graceful Degradation**: Show cached data if fresh data unavailable
3. **User Notification**: Toast messages for non-critical errors
4. **Error Logging**: Console logging for debugging (production: analytics)

## Testing Strategy

### Unit Testing

**Priority Components:**
1. Statistics calculation functions
2. Date utilities (streak calculation, date formatting)
3. Storage service methods
4. Validation functions

**Testing Framework:** Jest (included with React Native)

**Example Test Cases:**
```typescript
describe('calculateCurrentStreak', () => {
  it('should return 0 for no entries', () => {
    expect(calculateCurrentStreak([])).toBe(0);
  });
  
  it('should calculate streak correctly for consecutive days', () => {
    const entries = [
      { completedAt: '2025-11-17' },
      { completedAt: '2025-11-16' },
      { completedAt: '2025-11-15' },
    ];
    expect(calculateCurrentStreak(entries)).toBe(3);
  });
  
  it('should break streak on missing day', () => {
    const entries = [
      { completedAt: '2025-11-17' },
      { completedAt: '2025-11-15' }, // Gap here
      { completedAt: '2025-11-14' },
    ];
    expect(calculateCurrentStreak(entries)).toBe(1);
  });
});
```

### Integration Testing

**Focus Areas:**
1. Onboarding flow completion
2. Habit CRUD operations with storage
3. Theme switching and persistence
4. Entry creation and statistics updates

### Manual Testing Checklist

**Onboarding:**
- [ ] First launch shows onboarding
- [ ] Skip button works
- [ ] Completion persists
- [ ] Second launch skips onboarding

**Habit Management:**
- [ ] Create habit with all fields
- [ ] Create habit with minimal fields
- [ ] Edit habit updates correctly
- [ ] Delete habit shows confirmation
- [ ] Delete removes all entries

**Tracking:**
- [ ] Mark habit complete for today
- [ ] Toggle completion off
- [ ] Cannot mark future dates
- [ ] Completion updates statistics

**Statistics:**
- [ ] Streak calculates correctly
- [ ] Completion rate accurate
- [ ] History displays correctly
- [ ] Empty state shows properly

**Theme:**
- [ ] Toggle switches immediately
- [ ] Preference persists
- [ ] All screens respect theme
- [ ] Colors are warm and inviting

**Settings:**
- [ ] Reset onboarding works
- [ ] Clear data shows confirmation
- [ ] Clear data removes everything
- [ ] Version number displays

## Performance Considerations

### Optimization Strategies

1. **List Rendering**
   - Use `FlatList` with `getItemLayout` for fixed-height items
   - Implement `keyExtractor` properly
   - Use `React.memo` for HabitCard components

2. **State Management**
   - Keep habit list in context for global access
   - Use local state for UI-only state
   - Debounce search/filter inputs

3. **Storage Operations**
   - Batch writes when possible
   - Cache frequently accessed data
   - Use optimistic updates for better UX

4. **Animations**
   - Use `react-native-reanimated` for 60fps animations
   - Avoid animating expensive properties
   - Use `useNativeDriver` where possible

### Performance Targets

- App launch to interactive: < 2 seconds
- Habit list render (100 items): < 100ms
- Habit completion toggle: < 50ms (perceived instant)
- Statistics calculation: < 200ms
- Storage operations: < 500ms

## Accessibility

### WCAG Compliance

1. **Color Contrast**
   - Minimum 4.5:1 for normal text
   - Minimum 3:1 for large text
   - Test warm colors against backgrounds

2. **Touch Targets**
   - Minimum 44x44 points for all interactive elements
   - Extra padding around small icons

3. **Screen Reader Support**
   - Meaningful labels for all interactive elements
   - Announce habit completion status
   - Describe statistics clearly

4. **Keyboard Navigation**
   - Logical tab order
   - Visible focus indicators

### Accessibility Props

```typescript
// Example for HabitCard
<Pressable
  accessible={true}
  accessibilityLabel={`${habit.name}, ${isCompleted ? 'completed' : 'not completed'}`}
  accessibilityRole="checkbox"
  accessibilityState={{ checked: isCompleted }}
  accessibilityHint="Double tap to toggle completion"
>
```

## Future Enhancements

### Phase 2 Features (Not in Current Scope)

1. **Habit Scheduling**
   - Custom frequency (daily, weekly, specific days)
   - Time-based reminders

2. **Social Features**
   - Share progress with friends
   - Accountability partners

3. **Advanced Analytics**
   - Trends over time
   - Correlation between habits
   - Export data as CSV

4. **Customization**
   - Custom color themes
   - Habit categories/tags
   - Custom icons

5. **Cloud Sync**
   - Cross-device synchronization
   - Backup and restore

6. **Gamification**
   - Achievements and badges
   - Milestone celebrations
   - Leaderboards (optional)

## Technical Decisions & Rationale

### Why Expo Router?
- Already integrated in skeleton
- File-based routing simplifies navigation
- Built-in deep linking support
- Easy modal implementation

### Why AsyncStorage?
- Already included in dependencies
- Sufficient for habit data volume
- Simple API, no complex setup
- Reliable for key-value storage

### Why Not Use a State Management Library?
- App complexity doesn't warrant Redux/MobX
- React Context sufficient for theme and habits
- Reduces bundle size and complexity
- Easier to maintain

### Why Calculate Statistics on Demand?
- Data volume is small (< 1000 entries typical)
- Calculations are fast (< 200ms)
- Avoids data synchronization issues
- Simpler implementation

### Why No Backend?
- Offline-first approach
- No user accounts needed initially
- Faster development
- Better privacy
- Can add later if needed

## Migration Path

### From Skeleton to Habby

1. **Update Theme** (Requirement 5, 6)
   - Extend existing theme with warm colors
   - Update ThemeContext to use new colors
   - Test all existing components with new theme

2. **Add Storage Service** (Requirement 8)
   - Extend existing storage.ts
   - Add habit and entry methods
   - Implement error handling

3. **Create Data Models** (Requirement 2, 3)
   - Define TypeScript interfaces
   - Create utility functions
   - Add validation logic

4. **Build Core Components** (Requirement 2, 3, 4)
   - HabitCard, Checkbox, Modal
   - Reuse existing Button and Card
   - Add new StatCard component

5. **Implement Screens** (Requirement 1, 2, 3, 4, 7)
   - Onboarding flow
   - Habits list (replace index.tsx)
   - Habit details
   - Statistics (replace profile.tsx)
   - Settings (update settings.tsx)

6. **Add Navigation Logic** (Requirement 1)
   - Check onboarding status in _layout.tsx
   - Conditional routing
   - Modal navigation

7. **Polish & Test** (Requirement 6)
   - Add animations
   - Refine spacing and colors
   - Manual testing
   - Fix bugs

### Breaking Changes

- Remove existing profile screen content
- Replace index.tsx content entirely
- Update app.json with new name and branding
- Generate new app icons with Habby branding
