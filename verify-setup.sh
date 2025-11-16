#!/bin/bash

echo "🔍 Verifying React Native Expo Setup..."
echo ""

# Check if gesture-handler is imported first
echo "1. Checking gesture-handler import order..."
if head -n 1 app/_layout.tsx | grep -q "react-native-gesture-handler"; then
    echo "   ✅ gesture-handler imported first"
else
    echo "   ❌ gesture-handler NOT imported first!"
    echo "   First line should be: import 'react-native-gesture-handler';"
fi

# Check if dependencies are installed
echo ""
echo "2. Checking dependencies..."
if npm list react-native-gesture-handler 2>/dev/null | grep -q "react-native-gesture-handler@"; then
    echo "   ✅ react-native-gesture-handler installed"
else
    echo "   ❌ react-native-gesture-handler NOT installed"
fi

if npm list react-native-reanimated 2>/dev/null | grep -q "react-native-reanimated@"; then
    echo "   ✅ react-native-reanimated installed"
else
    echo "   ❌ react-native-reanimated NOT installed"
fi

# Check babel config
echo ""
echo "3. Checking babel configuration..."
if grep -q "react-native-reanimated/plugin" babel.config.js; then
    echo "   ✅ reanimated plugin configured"
else
    echo "   ❌ reanimated plugin NOT configured"
fi

# Check Button component
echo ""
echo "4. Checking Button component..."
if grep -q "TouchableOpacity.*react-native-gesture-handler" src/components/Button.tsx; then
    echo "   ✅ Button uses TouchableOpacity from gesture-handler"
else
    echo "   ❌ Button NOT using TouchableOpacity from gesture-handler"
fi

# Check for GestureHandlerRootView
echo ""
echo "5. Checking root layout..."
if grep -q "GestureHandlerRootView" app/_layout.tsx; then
    echo "   ✅ GestureHandlerRootView found in root layout"
else
    echo "   ❌ GestureHandlerRootView NOT found"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Run: npm run clean"
echo "2. Run: rm -rf .expo node_modules/.cache"
echo "3. Run: npx expo start --clear"
echo "4. CLOSE Expo Go app completely on your device"
echo "5. REOPEN Expo Go and scan QR code"
echo ""
echo "⚠️  IMPORTANT: You MUST close and reopen Expo Go!"
echo "   Just pressing 'Reload' will NOT work!"
echo ""
