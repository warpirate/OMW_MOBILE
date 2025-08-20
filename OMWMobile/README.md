# OMW Mobile App

A comprehensive React Native CLI mobile application for the **On My Way** platform, providing multi-role support for Customers, Workers, Drivers, and Administrators with real-time features and native device integrations.

## 🚀 Features

### Multi-Role Support
- **Customer**: Book services, track workers, manage bookings
- **Worker**: Accept jobs, manage schedule, track earnings  
- **Driver**: Accept rides, navigation, earnings tracking
- **Admin**: User management, analytics, system oversight

### Core Capabilities
- 🔐 **Secure Authentication** with biometric support
- 📍 **Real-time Location Tracking** with GPS integration
- 💬 **Live Chat** for customer-service provider communication
- 🔔 **Push Notifications** via Firebase Cloud Messaging
- 💳 **Payment Processing** with multiple gateway support
- ⭐ **Rating & Review System** for service quality
- 📱 **Offline Capabilities** with local data synchronization
- 🔄 **Over-the-Air Updates** via CodePush

## 🛠 Tech Stack

- **Framework**: React Native CLI with TypeScript
- **Navigation**: React Navigation 6
- **State Management**: Zustand + React Context
- **HTTP Client**: Axios with interceptors
- **Real-time**: Socket.io client
- **Maps**: React Native Maps (Google Maps)
- **Notifications**: Firebase Messaging + Notifee
- **Storage**: React Native Keychain + AsyncStorage
- **Database**: SQLite for offline support
- **Authentication**: Biometric + JWT tokens
- **Updates**: CodePush (App Center)

## 📱 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **React Native CLI** >= 12.x
- **Android Studio** (for Android)
- **Xcode** >= 15.x (for iOS)
- **CocoaPods** >= 1.12.x (for iOS)

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd OMWMobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration values:
   - API endpoints
   - Firebase configuration  
   - Google Maps API keys
   - CodePush deployment keys

4. **iOS Setup** (iOS only)
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

### Running the App

#### Development Mode

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS  
npm run ios
```

#### Production Builds

```bash
# Android APK
npm run android:release

# iOS IPA (requires Xcode)
npm run ios:release
```

## 📁 Project Structure

```
OMWMobile/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── common/          # Common components
│   ├── contexts/            # React Context providers
│   ├── navigation/          # Navigation configuration
│   ├── screens/             # Screen components
│   │   ├── auth/            # Authentication screens
│   │   ├── common/          # Common screens
│   │   ├── customer/        # Customer-specific screens
│   │   ├── worker/          # Worker-specific screens
│   │   ├── driver/          # Driver-specific screens
│   │   └── admin/           # Admin-specific screens
│   ├── services/            # API services and utilities
│   ├── store/               # Zustand stores
│   ├── types/               # TypeScript type definitions
│   ├── theme/               # Theme and styling
│   ├── config/              # App configuration
│   └── assets/              # Images, fonts, etc.
├── android/                 # Android native code
├── ios/                     # iOS native code
└── __tests__/               # Test files
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# API Configuration
API_BASE_URL=https://api.onmyway.com/v1
SOCKET_URL=wss://api.onmyway.com

# Firebase Configuration
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_APP_ID=your_app_id

# Google Maps
GOOGLE_MAPS_API_KEY_ANDROID=your_android_key
GOOGLE_MAPS_API_KEY_IOS=your_ios_key

# CodePush
CODEPUSH_KEY_ANDROID=your_android_codepush_key
CODEPUSH_KEY_IOS=your_ios_codepush_key
```

### Native Dependencies Setup

#### Android Permissions
Add to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
```

#### iOS Info.plist
Add to `ios/OMWMobile/Info.plist`:
```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>This app needs location access to provide location-based services.</string>
<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>This app needs location access to track your location during services.</string>
<key>NSCameraUsageDescription</key>
<string>This app needs camera access to capture service completion photos.</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs photo library access to select images.</string>
<key>NSFaceIDUsageDescription</key>
<string>Use Face ID to authenticate securely.</string>
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📦 Building & Deployment

### CodePush Deployment

```bash
# Release to staging
npm run codepush:staging

# Release to production  
npm run codepush:production
```

### App Store Deployment

#### Android (Google Play)
```bash
# Generate release APK
npm run android:release

# Generate AAB bundle
npm run android:bundle
```

#### iOS (App Store)
```bash
# Archive for distribution
npm run ios:archive
```

## 🔍 Debugging

### Remote Debugging
- Enable **Remote Debugging** in React Native dev menu
- Use **Flipper** for advanced debugging and network inspection
- **Reactotron** for state management debugging

### Performance Monitoring
- **Firebase Performance** for app performance metrics
- **Sentry** for error tracking and crash reporting

## 📖 API Documentation

The app integrates with the OMW backend API. Key endpoints:

- **Authentication**: `/auth/login`, `/auth/register`, `/auth/refresh`
- **User Management**: `/users/profile`, `/users/update`
- **Bookings**: `/bookings/create`, `/bookings/track`, `/bookings/complete`
- **Services**: `/services/list`, `/services/search`
- **Real-time**: WebSocket events for live updates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software owned by OMW Platform.

## 🆘 Support

For support and questions:
- **Email**: dev@onmyway.com
- **Documentation**: [Internal Wiki]
- **Issue Tracker**: [Internal Jira]

---

**OMW Mobile App** - Connecting customers with service providers, anytime, anywhere.
