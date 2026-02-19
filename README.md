# FitFlow - AI-Powered Calorie & Macro Tracker

A luxurious, modern nutrition tracking app with AI food recognition. Built with React Native + Expo for cross-platform support (iOS + Android).

## ✨ Features

- **📸 AI Food Scanning**: Snap a photo and get instant calorie/macro estimates
- **📊 Daily Tracking**: Monitor calories, protein, carbs, and fat
- **📈 Progress Visualization**: Beautiful charts and streak tracking
- **🎨 Luxurious Design**: Premium aesthetic with rose-gold accents
- **🔄 Cross-Platform**: Single codebase for iOS and Android

## 🎯 Design Philosophy

**Tailored for women** who want:
- Elegant, minimalist interface
- Soft luxury aesthetic (rose-gold, cream tones)
- Intuitive, frictionless experience
- Beautiful data visualization

## 🛠️ Tech Stack

- **Framework**: React Native + Expo SDK 52
- **Navigation**: Expo Router (file-based routing)
- **AI**: OpenAI GPT-4o Vision (for food analysis)
- **Charts**: react-native-chart-kit
- **Icons**: lucide-react-native

## 📱 Installation

### Prerequisites

```bash
# Install Node.js dependencies
npm install

# Install Expo CLI
npm install -g expo-cli
```

### Running the App

**Development (Expo Go):**
```bash
npm start
# Scan QR code with Expo Go app on your phone
```

**iOS Simulator:**
```bash
npm run ios
```

**Android Emulator:**
```bash
npm run android
```

## 🏗️ Building for Production

### Android APK (Can be built from Linux)

**Option 1: EAS Build (Recommended)**
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK
eas build --platform android --output ./FitFlow.apk
```

**Option 2: Local Build**
```bash
# Install dependencies
npm install

# Start development server
npm start

# Press 'a' for Android
```

### iOS (Requires macOS + Xcode)

**Option 1: EAS Build (Recommended)**
```bash
eas build --platform ios
```

**Option 2: Local Build**
```bash
# Install pods
cd ios && pod install && cd ..

# Run in Xcode
npm run ios
```

## 🔐 Configuration

### AI Food Recognition (OpenAI)

1. **Get API Key**: https://platform.openai.com/api-keys
2. **Update `app/food-detail.tsx`:**

```typescript
// Add your API key
const OPENAI_API_KEY = 'your-api-key-here';

// Update the analyzeFood function:
const analyzeFood = async (imageUri: string) => {
  const base64Image = await FileSystem.readAsStringAsync(imageUri, {
    encoding: 'base64',
  });

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: [
          {
            type: 'text',
            text: `Analyze this food image and return ONLY a JSON object with this exact structure:
            {
              "name": "meal name",
              "calories": number,
              "protein": number,
              "carbs": number,
              "fat": number,
              "confidence": number (0-1)
            }`
          },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${base64Image}`
            }
          }
        ]
      }],
      max_tokens: 500
    })
  });

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
};
```

### Alternative AI Options

**Google Cloud Vision + Custom Model:**
- More cost-effective at scale
- Requires training on food datasets

**FoodAI API:**
- Specialized food recognition
- https://www.foodai.io/

## 🎨 Customization

### Colors & Branding

Edit `app/(tabs)/_layout.tsx` and screen files to change:

```typescript
// Primary color
primary: '#D4A574', // Rose gold

// Accent colors
protein: '#8B5CF6', // Purple
carbs: '#EC4899',   // Pink
fat: '#F59E0B'      // Orange
```

### App Name & Icon

1. **Update `app.json`:**
```json
{
  "expo": {
    "name": "Your App Name",
    "icon": "./assets/your-icon.png"
  }
}
```

2. **Add icon assets** (1024x1024 PNG):
- `assets/icon.png`
- `assets/adaptive-icon.png`
- `assets/splash.png`

## 📦 Project Structure

```
FitFlow/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Tab navigation
│   │   ├── index.tsx        # Home dashboard
│   │   ├── camera.tsx       # Scan tab
│   │   ├── progress.tsx     # Progress/charts
│   │   └── profile.tsx      # User profile
│   ├── _layout.tsx          # Root layout
│   ├── camera.tsx           # Camera modal
│   └── food-detail.tsx      # AI analysis screen
├── assets/                  # Images, icons, fonts
├── app.json                 # Expo config
├── package.json
└── tsconfig.json
```

## 🚀 Deployment

### Google Play Store (Android)

1. **Build APK or AAB:**
```bash
eas build --platform android --output ./fitflow.aab
```

2. **Create developer account**: https://play.google.com/console ($25 one-time)

3. **Upload AAB** and complete store listing

### Apple App Store (iOS)

1. **Build IPA:**
```bash
eas build --platform ios
```

2. **Create developer account**: https://developer.apple.com ($99/year)

3. **Upload via Transporter** and complete App Store Connect

## 🔒 Security Notes

- **Never commit API keys** to Git
- Use **environment variables** for sensitive data
- For production: proxy API calls through backend

## 📊 Adding Backend (Optional)

For persistent data, integrate:

**Firebase:**
```bash
npm install firebase
```

**Supabase:**
```bash
npm install @supabase/supabase-js
```

## 🐛 Troubleshooting

**Metro bundler issues:**
```bash
npm start -- --clear
```

**iOS build fails:**
```bash
cd ios && pod install && cd ..
```

**TypeScript errors:**
```bash
npm install --save-dev @types/react @types/react-native
```

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🤝 Support

For issues or questions:
- GitHub Issues: [Create issue here]
- Expo Forums: https://forums.expo.dev

---

**Built with ❤️ using React Native + Expo**
