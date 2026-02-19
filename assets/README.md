# Assets

This folder should contain:

## Required Images

### Icon (1024x1024 PNG)
- `icon.png` - App icon for all platforms
- `adaptive-icon.png` - Android adaptive icon
- `favicon.png` - Web favicon

### Splash Screen
- `splash.png` - Splash screen image (recommend 1284x2778 for iOS)

## Quick Placeholders

For testing, you can use temporary images:

```bash
# Create a simple placeholder icon
convert -size 1024x1024 xc:#D4A574 -gravity center -pointsize 400 -fill white -annotate +0+0 "FF" assets/icon.png

# Or download free icons from:
# - https://www.flaticon.com
# - https://www.iconfinder.com
# - https://thenounproject.com
```

## Recommended Design

**Colors:**
- Primary: #D4A574 (Rose gold)
- Background: #FAF7F5 (Cream)

**Style:**
- Minimal food icon (fork/knife, apple, etc.)
- Clean, simple shapes
- High contrast for visibility

## Resources

**Free Icon Sets:**
- Flaticon: https://www.flaticon.com
- Iconfinder: https://www.iconfinder.com
- Noun Project: https://thenounproject.com

**Online Icon Generator:**
- https://realfavicongenerator.net
- https://appicon.co

For now, the app will use Expo's default icons until you add custom ones.
