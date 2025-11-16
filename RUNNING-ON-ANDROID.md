# Running on Android Device

## Quick Start

Your Android device is connected! Here's how to run the app:

### Option 1: Using Expo Go (Recommended for Development)

1. **Install Expo Go** on your Android device from Google Play Store

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Connect your device:**
   - Make sure your phone and computer are on the same WiFi network
   - Open Expo Go app on your phone
   - Scan the QR code shown in the terminal
   - Or press `a` in the terminal to automatically open on connected device

### Option 2: Direct Install via ADB

If you want to install the app directly (without Expo Go):

1. **Build the development client:**
   ```bash
   npx expo prebuild
   npx expo run:android
   ```

   Note: This requires Android SDK to be installed and configured.

## Troubleshooting

### macOS Metadata Files Error

If you see errors about `._*` files, run:
```bash
npm run clean
```

This removes macOS metadata files that can cause bundling issues.

### Device Not Detected

Check your device connection:
```bash
adb devices
```

You should see your device listed. If not:
- Enable USB debugging on your Android device
- Try a different USB cable
- Restart adb: `adb kill-server && adb start-server`

### Metro Bundler Issues

Clear the cache and restart:
```bash
npm start -- --clear
```

### WiFi Connection Issues

If your phone can't connect via WiFi:
1. Make sure both devices are on the same network
2. Check your firewall settings
3. Try using tunnel mode: `npm start -- --tunnel`

## Development Workflow

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Make changes** to your code

3. **See updates instantly** - Expo will hot reload your changes

4. **Shake your device** to open the developer menu

5. **Press `r` in terminal** to reload the app manually

## Building for Production

When ready to build a production APK:

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build APK
eas build --platform android --profile preview
```

## Useful Commands

```bash
npm start              # Start development server
npm start -- --clear   # Start with cleared cache
npm run clean          # Remove macOS metadata files
adb devices            # List connected Android devices
adb logcat             # View Android system logs
```

## Current Status

✅ Development server is running
✅ Metro bundler is ready
✅ QR code is displayed
✅ Ready to scan with Expo Go

**Next Step:** Open Expo Go on your Android device and scan the QR code!
