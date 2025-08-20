import {Platform} from 'react-native';

// App Configuration Constants
export const APP_CONFIG = {
  APP_NAME: 'OMW Mobile',
  VERSION: '1.0.0',
  BUILD_NUMBER: '1',
  BUNDLE_ID: Platform.select({
    ios: 'com.omw.mobile',
    android: 'com.omw.mobile',
  }),
};

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.API_BASE_URL || 'https://api.onmyway.com/v1',
  SOCKET_URL: process.env.SOCKET_URL || 'wss://api.onmyway.com',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};

// Firebase Configuration
export const FIREBASE_CONFIG = {
  API_KEY: process.env.FIREBASE_API_KEY || '',
  AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN || '',
  PROJECT_ID: process.env.FIREBASE_PROJECT_ID || '',
  STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET || '',
  MESSAGING_SENDER_ID: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
  APP_ID: process.env.FIREBASE_APP_ID || '',
};

// Google Maps Configuration
export const MAPS_CONFIG = {
  API_KEY: Platform.select({
    ios: process.env.GOOGLE_MAPS_API_KEY_IOS || '',
    android: process.env.GOOGLE_MAPS_API_KEY_ANDROID || '',
  }),
  DEFAULT_REGION: {
    latitude: 28.6139,
    longitude: 77.2090,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@omw:auth_token',
  REFRESH_TOKEN: '@omw:refresh_token',
  USER_DATA: '@omw:user_data',
  ONBOARDING_COMPLETED: '@omw:onboarding_completed',
  THEME_PREFERENCE: '@omw:theme_preference',
  LANGUAGE_PREFERENCE: '@omw:language_preference',
  LOCATION_PERMISSION: '@omw:location_permission',
  NOTIFICATION_SETTINGS: '@omw:notification_settings',
} as const;

// Notification Topics
export const NOTIFICATION_TOPICS = {
  ALL_USERS: 'all_users',
  CUSTOMERS: 'customers',
  WORKERS: 'workers',
  DRIVERS: 'drivers',
  ADMINS: 'admins',
  BOOKING_UPDATES: 'booking_updates',
  PROMOTIONS: 'promotions',
  SERVICE_UPDATES: 'service_updates',
} as const;

// App Center Configuration
export const CODEPUSH_CONFIG = {
  DEPLOYMENT_KEY: Platform.select({
    ios: process.env.CODEPUSH_KEY_IOS || '',
    android: process.env.CODEPUSH_KEY_ANDROID || '',
  }),
  CHECK_FREQUENCY: 'ON_APP_RESUME',
  INSTALL_MODE: 'IMMEDIATE',
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_BIOMETRIC_AUTH: true,
  ENABLE_DARK_MODE: false,
  ENABLE_OFFLINE_MODE: true,
  ENABLE_PUSH_NOTIFICATIONS: true,
  ENABLE_LOCATION_TRACKING: true,
  ENABLE_CHAT: true,
  ENABLE_VIDEO_CALL: false,
  ENABLE_PAYMENT_GATEWAY: true,
  ENABLE_REFERRAL_SYSTEM: true,
  ENABLE_RATING_SYSTEM: true,
} as const;

// Business Rules
export const BUSINESS_RULES = {
  MIN_BOOKING_AMOUNT: 100,
  MAX_BOOKING_AMOUNT: 50000,
  BOOKING_CANCELLATION_TIME: 30, // minutes
  WORKER_SEARCH_RADIUS: 10, // km
  DRIVER_SEARCH_RADIUS: 5, // km
  DEFAULT_SERVICE_DURATION: 60, // minutes
  MAX_IMAGES_PER_BOOKING: 5,
  RATING_SCALE: {MIN: 1, MAX: 5},
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please try again.',
  UNAUTHORIZED: 'Please login to continue.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'Something went wrong. Please try again later.',
  LOCATION_PERMISSION_DENIED: 'Location permission is required for this feature.',
  CAMERA_PERMISSION_DENIED: 'Camera permission is required to take photos.',
  STORAGE_PERMISSION_DENIED: 'Storage permission is required to save files.',
} as const;

// Date/Time Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  API: 'yyyy-MM-dd',
  TIME: 'HH:mm',
  DATETIME: 'MMM dd, yyyy HH:mm',
  FULL: 'EEEE, MMM dd, yyyy HH:mm',
} as const;

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  SPLASH: 2000,
} as const;

// Screen Dimensions
export const SCREEN_DIMENSIONS = {
  HEADER_HEIGHT: 60,
  TAB_BAR_HEIGHT: 80,
  BOTTOM_SAFE_AREA: Platform.OS === 'ios' ? 34 : 0,
} as const;

export default {
  APP_CONFIG,
  API_CONFIG,
  FIREBASE_CONFIG,
  MAPS_CONFIG,
  STORAGE_KEYS,
  NOTIFICATION_TOPICS,
  CODEPUSH_CONFIG,
  FEATURE_FLAGS,
  BUSINESS_RULES,
  ERROR_MESSAGES,
  DATE_FORMATS,
  ANIMATION_DURATION,
  SCREEN_DIMENSIONS,
};
