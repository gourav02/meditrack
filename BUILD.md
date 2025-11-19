# MediTrack Build Instructions

## Prerequisites
- Node.js >= 18
- JDK 17
- Android Studio & SDK (for Android)
- Xcode 15+ (for iOS, macOS only)
- CocoaPods (for iOS)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install iOS pods (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

## Firebase Configuration
1. Go to Firebase Console and create a project.
2. Add Android app:
   - Package name: `com.meditrack`
   - Download `google-services.json` and place it in `android/app/`.
3. Add iOS app:
   - Bundle ID: `org.reactjs.native.example.MediTrack` (or your custom ID)
   - Download `GoogleService-Info.plist` and place it in `ios/`.
   - Add the file to the Xcode project (drag and drop into the project navigator).

## Android Build
### Debug
```bash
npx react-native run-android
```

### Release APK
1. Generate a signing key:
   ```bash
   keytool -genkey -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```
   Place it in `android/app/`.
2. Configure `android/gradle.properties` with keystore info.
3. Build:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
   APK will be in `android/app/build/outputs/apk/release/`.

### Release AAB (Play Store)
```bash
cd android
./gradlew bundleRelease
```

## iOS Build
### Debug
```bash
npx react-native run-ios
```

### Release (TestFlight / App Store)
1. Open `ios/MediTrack.xcworkspace` in Xcode.
2. Select "Any iOS Device (arm64)" as build target.
3. Go to Product > Archive.
4. Once archived, use the Organizer to "Distribute App".

## Troubleshooting
- **Metro Connection Issues**: Run `adb reverse tcp:8081 tcp:8081` for Android.
- **Pod Issues**: Run `cd ios && pod deintegrate && pod install`.
- **Cache Issues**: Run `npm start -- --reset-cache`.
