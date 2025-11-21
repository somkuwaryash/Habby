# Habby - Habit Tracker App

A warm and friendly habit tracking application built with React Native and Expo.

## Features

✨ **Habit Management**
- Create, edit, and delete habits
- Add custom colors and emoji icons
- Optional descriptions for each habit

📊 **Progress Tracking**
- Mark habits complete each day
- Track current and longest streaks
- View 30-day completion rates
- Visual completion history

📈 **Statistics**
- Overall performance metrics
- Individual habit statistics
- Motivational messages

🎨 **Beautiful Design**
- Warm color palette (coral, peach, gold)
- Light and dark mode support
- Smooth animations
- Intuitive interface

🚀 **Onboarding**
- Welcome screens for new users
- Skip option available
- Can be reset in settings

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Physical Device**: Scan the QR code with Expo Go app

## Project Structure

```
habby/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Tab navigation
│   │   ├── index.tsx            # Habits list (home)
│   │   ├── profile.tsx          # Statistics
│   │   └── settings.tsx         # Settings
│   ├── onboarding/              # Onboarding flow
│   │   ├── welcome.tsx
│   │   ├── track.tsx
│   │   └── progress.tsx
│   ├── habit-form.tsx           # Add/edit habit modal
│   ├── habit-details.tsx        # Habit details screen
│   └── _layout.tsx              # Root layout
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── HabitCard.tsx
│   │   ├── Modal.tsx
│   │   └── StatCard.tsx
│   ├── context/                 # React Context
│   │   └── ThemeContext.tsx
│   ├── hooks/                   # Custom hooks
│   │   └── useTheme.ts
│   ├── services/                # Services
│   │   └── storage.ts           # AsyncStorage wrapper
│   ├── types/                   # TypeScript types
│   │   ├── habit.ts
│   │   ├── statistics.ts
│   │   └── theme.ts
│   └── utils/                   # Utility functions
│       ├── colors.ts
│       └── statistics.ts
└── assets/                      # Images and fonts

```

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **Language**: TypeScript
- **Storage**: AsyncStorage
- **Animations**: React Native Reanimated
- **Icons**: Expo Vector Icons (Ionicons)

## Color Palette

### Light Mode
- Primary: `#FF6B35` (Coral Orange)
- Secondary: `#FFB84D` (Golden Yellow)
- Accent: `#FF9F80` (Soft Peach)
- Background: `#FFF8F3` (Warm White)

### Dark Mode
- Primary: `#FF8C61` (Softer Coral)
- Secondary: `#FFB84D` (Golden Yellow)
- Accent: `#FF9F80` (Soft Peach)
- Background: `#1A1410` (Warm Dark Brown)

## Key Features Implementation

### Habit Tracking
- Daily completion toggle with animated checkbox
- Automatic streak calculation
- Completion history stored locally

### Statistics Calculation
- Current streak: Consecutive days from today backwards
- Longest streak: Best streak ever achieved
- 30-day completion rate: Percentage of days completed
- Visual calendar grid showing last 30 days

### Data Persistence
- All data stored locally using AsyncStorage
- Automatic save on every action
- No internet connection required

### Theme System
- Light and dark mode support
- Warm color palette in both themes
- Preference saved and persisted
- Instant theme switching

## Scripts

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web

# Clean project
npm run clean
```

## Future Enhancements

- Custom habit frequencies (weekly, specific days)
- Reminders and notifications
- Data export/import
- Cloud sync
- Habit categories
- Achievement badges
- Widgets

## License

MIT

## Author

Built with ❤️ using Expo and React Native
