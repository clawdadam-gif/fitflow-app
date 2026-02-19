# 🚀 Quick Start Guide - FitFlow

Get your sister's app running in 15 minutes!

## Step 1: Install Dependencies (2 min)

```bash
cd FitFlow
npm install
```

## Step 2: Test in Expo (5 min)

### Option A: Use Expo Go (Easiest)

1. **Install Expo Go** on her iPhone from App Store
2. **Start the app:**
```bash
npm start
```
3. **Scan the QR code** with Expo Go app
4. **App opens on her phone!**

### Option B: Build Test Build (Better)

1. **Install EAS CLI:**
```bash
npm install -g eas-cli
eas login
```

2. **Build development build:**
```bash
eas build --platform ios --profile development
```

3. **Install on her iPhone** (EAS will send a link)

## Step 3: Add AI Food Recognition (5 min)

**Skip this step if testing without AI first.**

1. **Get OpenAI API key:** https://platform.openai.com/api-keys
2. **Create `.env` file:**
```env
OPENAI_API_KEY=sk-your-key-here
```
3. **Update `app/food-detail.tsx`:**
   - Replace the `analyzeFood` function
   - Copy code from `AI-INTEGRATION.md`

## Step 4: Build for Distribution (3 min)

### Android APK (Can do from Linux!)

```bash
eas build --platform android --output ./FitFlow.apk
```

**Send the APK to your sister:**
- Email it to her
- Upload to Google Drive and share link
- She installs: "Allow unknown sources" → Open APK → Install

### iOS (iPhone App Store)

**Automatic (EAS Build):**
```bash
eas build --platform ios
```

**Manual (Requires Mac):**
```bash
npm run ios
# Opens in Xcode
# Product → Archive
# Upload to App Store Connect
```

## 📱 Sending to Your Sister

### Option 1: TestFlight (Free, Easy)

1. Build iOS app via EAS
2. Add her as TestFlight tester
3. She gets link to install

### Option 2: Direct IPA Install

1. Build `.ipa` file
2. Use AltStore or Sideloadly
3. She installs without App Store

### Option 3: Android APK (Easiest)

1. Build APK (shown above)
2. Send APK file
3. She installs directly

## ✅ Pre-Launch Checklist

- [ ] Camera permissions work
- [ ] AI food scanning works
- [ ] Can add meals manually
- [ ] Progress charts display correctly
- [ ] Profile saves preferences
- [ ] App looks good on her iPhone screen size

## 🎨 Customizing for Your Sister

### Change Her Name

Edit `app/(tabs)/index.tsx`:
```typescript
<Text style={styles.greeting}>Good evening ✨</Text>
```

### Change Profile Initial

Edit `app/(tabs)/profile.tsx`:
```typescript
<Text style={styles.profileInitial}>S</Text>  // First initial
```

### Customize Goals

Edit `app/(tabs)/index.tsx`:
```typescript
calories: { current: 1250, goal: 1800 },  // Adjust goal
```

### Change Colors

Edit `app/(tabs)/_layout.tsx`:
```typescript
tabBarActiveTintColor: '#D4A574',  // Rose gold - change to any color
```

## 🔐 Security Notes

**⚠️ NEVER commit `.env` file with API keys!**

Git will ignore it automatically (see `.gitignore`).

## 📊 Adding Backend (Optional)

If she wants data synced across devices:

### Firebase Setup

```bash
# Install Firebase
npm install firebase

# Create project at https://console.firebase.google.com
# Add iOS/Android app
# Download config files
```

### Supabase Setup

```bash
npm install @supabase/supabase-js

# Create project at https://supabase.com
# Get API keys
# Update app code
```

## 🐛 Common Issues

### "Metro bundler stuck"

```bash
npm start -- --clear
```

### "TypeScript errors"

```bash
npm install --save-dev @types/react @types/react-native
```

### "Camera not working"

- Check permissions in `app.json`
- Test on real device (not simulator)
- Ensure camera access allowed

### "AI not working"

- Verify OpenAI API key
- Check account has credits
- Review console logs for errors

## 📞 Support

**Docs:** See `README.md` for full documentation
**AI Setup:** See `AI-INTEGRATION.md` for AI configuration

## 🎉 She'll Love It!

Key features she'll appreciate:
- **Beautiful design** - Rose gold, luxurious feel
- **Easy to use** - Just snap a photo
- **Track progress** - Streaks, charts, goals
- **Not overwhelming** - Clean, minimalist

---

**Built with love for your sister! 💖**
