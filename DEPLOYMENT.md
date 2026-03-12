# Ministry Companion - Deployment Guide

## Overview

Ministry Companion can be deployed as:
1. A web app (Vercel, Netlify, etc.)
2. A PWA (installable from browser)
3. Native iOS app (Apple App Store)
4. Native Android app (Google Play Store)

---

## 1. Web Deployment (Vercel)

### Prerequisites
- Vercel account (free at vercel.com)
- GitHub account with your code

### Steps

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
6. Click "Deploy"

Your app will be live at `your-project.vercel.app`

---

## 2. PWA (Progressive Web App)

The app is already configured as a PWA. Users can:

**On Desktop (Chrome, Edge, Firefox):**
- Click the install button in the address bar
- Or go to Menu → "Install Ministry Companion"

**On Mobile (iOS Safari):**
- Tap Share → "Add to Home Screen"

**On Mobile (Android Chrome):**
- Tap Menu → "Install app"

The app works offline and can be updated automatically.

---

## 3. iOS App Deployment

### Prerequisites
- Mac with Xcode installed
- Apple Developer account ($99/year)
- iOS SDK

### Build Steps

```bash
# Build web version
npm run build

# Add iOS platform
npx cap add ios

# Open Xcode
npx cap open ios
```

### In Xcode

1. Select "Ministry Companion" in the project navigator
2. Go to Signing & Capabilities
3. Select your team
4. Change Bundle ID to a unique identifier (e.g., `com.yourname.ministrysolutions.companion`)
5. Build for testing: Product → Build

### Submit to App Store

1. In Xcode: Product → Archive
2. Organizer window opens
3. Click "Distribute App"
4. Follow the steps to submit to App Store Connect
5. Fill in app details and wait for review (typically 24-48 hours)

---

## 4. Android App Deployment

### Prerequisites
- Android Studio installed
- Android SDK (API 31+)
- Google Play Developer account ($25 one-time)

### Build Steps

```bash
# Build web version
npm run build

# Add Android platform
npx cap add android

# Open Android Studio
npx cap open android
```

### In Android Studio

1. Select "Build Variants" → Release
2. Build → Generate Signed Bundle/APK
3. Create a keystore (use the same one for all future updates):
   - Key store path: Create a new one
   - Key alias: `release`
4. Click "Create"
5. Android Studio generates an .aab file

### Submit to Google Play

1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app
3. Fill in app details
4. Upload the .aab file to Internal Testing first
5. Test the app
6. Move to Production track
7. Submit for review (typically 3-4 hours for review)

---

## 5. Environment Variables

Create a `.env` file in the root directory:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

These values are in your Supabase dashboard under Settings → API.

---

## 6. Updating the App

### Web/PWA
Just redeploy to Vercel - users get the latest version automatically.

### iOS
1. Increase version number in Xcode
2. Archive and submit new build to App Store

### Android
1. Increase versionCode in Android Studio
2. Generate new signed APK/AAB
3. Upload to Google Play Console

---

## 7. Monitoring & Analytics

### Track Usage
Add analytics in your Supabase database to see:
- Number of active users
- Features most used
- Error rates

### Performance
Monitor at:
- Vercel Dashboard (web)
- Xcode (iOS crashes)
- Google Play Console (Android crashes)

---

## 8. Support & Troubleshooting

### iOS Build Issues
- Ensure CocoaPods is installed: `sudo gem install cocoapods`
- Clean build: Product → Clean Build Folder
- Update pods: `cd ios/App && pod install`

### Android Build Issues
- Update Android SDK in Android Studio
- Ensure gradle is up to date
- Check that API 31+ is selected

### PWA Installation Issues
- Clear browser cache
- Check manifest.json is valid
- Ensure HTTPS is used (required for PWA)

---

## 9. App Store Guidelines

### Important Notes

- **Pricing**: Decide if your app is free or paid
- **In-App Purchases**: Not needed for this app
- **Privacy**: Your Supabase terms apply
- **Content Rating**: Fill out in both app stores
- **Screenshots**: Create engaging screenshots showing key features

### Rejection Reasons to Avoid
- No clear privacy policy
- Crashing on startup
- Outdated dependencies
- No offline functionality (PWA requirement)

---

## Quick Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Build for all platforms
npm run app:build

# Open in iOS
npm run app:ios

# Open in Android
npm run app:android

# Sync platforms
npx cap sync

# Update native dependencies
npx cap update
```

---

## Version Management

Keep track of your app versions. Recommended format:

- **1.0.0** - Initial release
- **1.0.1** - Bug fixes
- **1.1.0** - New features
- **2.0.0** - Major changes

---

For questions or issues, refer to:
- [Capacitor Documentation](https://capacitorjs.com)
- [Vercel Docs](https://vercel.com/docs)
- [Supabase Docs](https://supabase.com/docs)
