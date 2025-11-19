# Firebase & Environment Setup Guide

## 1. Fixing the Xcode Error
The error `xcode-select: error: tool 'xcodebuild' requires Xcode...` happens when your Mac is using the "Command Line Tools" instead of the full Xcode app for development.

**To fix this, run the following command in your terminal:**
```bash
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
```
*Note: You will need to enter your Mac login password. It won't show characters as you type.*

After running that, verify it worked by running:
```bash
xcode-select -p
```
It should output: `/Applications/Xcode.app/Contents/Developer`

---

## 2. Firebase Configuration

You need to download configuration files from the Firebase Console to connect your app to the backend.

### Step A: Create Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com/).
2. Click **"Add project"** and follow the setup (name it "MediTrack").
3. Enable **Authentication** (Email/Password) and **Firestore Database** in the console.

### Step B: Android Setup (`google-services.json`)
1. In your Firebase Project settings, click the **Android icon** to add an app.
2. **Package Name**: `com.meditrack` (This must match the `package` in `android/app/src/main/AndroidManifest.xml`).
3. Click **Register App**.
4. **Download `google-services.json`**.
5. Move this file to the **`android/app/`** folder in your project.
   - Path: `MediTrack/android/app/google-services.json`

### Step C: iOS Setup (`GoogleService-Info.plist`)
1. In Firebase Console, click **"Add app"** and select **iOS**.
2. **Bundle ID**: `org.reactjs.native.example.MediTrack` (This is the default. If you changed it, check `ios/MediTrack.xcodeproj` -> General tab).
3. Click **Register App**.
4. **Download `GoogleService-Info.plist`**.
5. **Important**: You must add this file via Xcode, not just the file system.
   - Open `ios/MediTrack.xcworkspace` in Xcode.
   - Right-click on the `MediTrack` folder (the yellow folder icon) in the left sidebar.
   - Select **"Add Files to 'MediTrack'..."**.
   - Select the downloaded `GoogleService-Info.plist`.
   - **Ensure "Copy items if needed" is CHECKED**.
   - Click **Add**.

### Step D: Rebuild
After adding these files, you must rebuild your native apps:

**Android:**
```bash
npx react-native run-android
```

**iOS:**
```bash
cd ios
pod install
cd ..
npx react-native run-ios
```
