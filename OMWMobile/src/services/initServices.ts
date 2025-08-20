import {Platform, PermissionsAndroid} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee, {AndroidImportance} from '@notifee/react-native';
import Geolocation from 'react-native-geolocation-service';
import {request, PERMISSIONS, RESULTS, type Permission} from 'react-native-permissions';

// Initialize all required services for the OMW app
export const initializeServices = async (): Promise<void> => {
  try {
    console.log('🚀 Initializing OMW services...');

    // Initialize Firebase messaging
    await initializeFirebaseMessaging();

    // Initialize local notifications
    await initializeNotifications();

    // Initialize location services
    await initializeLocationServices();

    // Initialize biometric authentication
    await initializeBiometrics();

    // Initialize background services
    await initializeBackgroundServices();

    console.log('✅ All services initialized successfully');
  } catch (error) {
    console.error('❌ Service initialization failed:', error);
    throw error;
  }
};

// Firebase Cloud Messaging setup
const initializeFirebaseMessaging = async (): Promise<void> => {
  try {
    // Request permission for iOS
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (!enabled) {
        console.warn('FCM permission not granted');
        return;
      }
    }

    // Get FCM token
    const fcmToken = await messaging().getToken();
    console.log('FCM Token:', fcmToken);

    // Handle background messages
    messaging().setBackgroundMessageHandler(async (remoteMessage: any) => {
      console.log('Background message:', remoteMessage);
      await handleBackgroundNotification(remoteMessage);
    });

    // Handle foreground messages
    messaging().onMessage(async (remoteMessage: any) => {
      console.log('Foreground message:', remoteMessage);
      await handleForegroundNotification(remoteMessage);
    });

  } catch (error) {
    console.error('Firebase messaging initialization error:', error);
  }
};

// Local notifications setup
const initializeNotifications = async (): Promise<void> => {
  try {
    // Request permission
    await notifee.requestPermission();

    // Create notification channels for Android
    if (Platform.OS === 'android') {
      await notifee.createChannel({
        id: 'omw_general',
        name: 'General Notifications',
        importance: AndroidImportance.HIGH,
      });

      await notifee.createChannel({
        id: 'omw_bookings',
        name: 'Booking Updates',
        importance: AndroidImportance.HIGH,
      });

      await notifee.createChannel({
        id: 'omw_location',
        name: 'Location Services',
        importance: AndroidImportance.LOW,
      });

      await notifee.createChannel({
        id: 'omw_chat',
        name: 'Chat Messages',
        importance: AndroidImportance.HIGH,
      });
    }

  } catch (error) {
    console.error('Notifications initialization error:', error);
  }
};

// Location services setup
const initializeLocationServices = async (): Promise<void> => {
  try {
    let hasPermission = false;

    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'OMW Location Permission',
          message: 'OMW needs access to your location to provide nearby services',
          buttonPositive: 'Allow',
          buttonNegative: 'Deny',
        }
      );
      hasPermission = granted === PermissionsAndroid.RESULTS.GRANTED;
    } else {
      // iOS: request authorization via RN Permissions and Geolocation API
      const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE as Permission);
      hasPermission = result === RESULTS.GRANTED;
    }

    if (hasPermission) {
      console.log('✅ Location services initialized');
    } else {
      console.warn('⚠️ Location permission not granted');
    }

  } catch (error) {
    console.error('Location services initialization error:', error);
  }
};

// Biometric authentication setup
const initializeBiometrics = async (): Promise<void> => {
  try {
    // Import biometrics dynamically to avoid errors on unsupported devices
    const ReactNativeBiometrics = require('react-native-biometrics').default;
    
    const rnBiometrics = new ReactNativeBiometrics();
    
    const {available, biometryType} = await rnBiometrics.isSensorAvailable();
    
    if (available) {
      console.log(`✅ Biometric authentication available: ${biometryType}`);
    } else {
      console.log('ℹ️ Biometric authentication not available');
    }
    
  } catch (error) {
    console.warn('Biometrics initialization error:', error);
  }
};

// Background services setup
const initializeBackgroundServices = async (): Promise<void> => {
  try {
    // Background geolocation for drivers/workers (when needed)
    // This will be enabled only when user is actively providing services
    
    console.log('✅ Background services configured');
  } catch (error) {
    console.error('Background services initialization error:', error);
  }
};

// Handle background notifications
const handleBackgroundNotification = async (remoteMessage: any): Promise<void> => {
  try {
    const {notification, data} = remoteMessage;
    
    if (notification) {
      await notifee.displayNotification({
        title: notification.title,
        body: notification.body,
        data: data,
        android: {
          channelId: getChannelId(data?.type || 'general'),
          smallIcon: 'ic_notification',
          importance: AndroidImportance.HIGH,
        },
        ios: {
          sound: 'default',
        },
      });
    }
  } catch (error) {
    console.error('Background notification handling error:', error);
  }
};

// Handle foreground notifications
const handleForegroundNotification = async (remoteMessage: any): Promise<void> => {
  try {
    const {notification, data} = remoteMessage;
    
    if (notification) {
      await notifee.displayNotification({
        title: notification.title,
        body: notification.body,
        data: data,
        android: {
          channelId: getChannelId(data?.type || 'general'),
          smallIcon: 'ic_notification',
          importance: AndroidImportance.HIGH,
        },
        ios: {
          sound: 'default',
        },
      });
    }
  } catch (error) {
    console.error('Foreground notification handling error:', error);
  }
};

// Get appropriate notification channel
const getChannelId = (notificationType: string): string => {
  switch (notificationType) {
    case 'booking':
      return 'omw_bookings';
    case 'chat':
      return 'omw_chat';
    case 'location':
      return 'omw_location';
    default:
      return 'omw_general';
  }
};
