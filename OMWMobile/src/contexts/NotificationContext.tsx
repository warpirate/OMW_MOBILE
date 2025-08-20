import React, {createContext, useContext, useEffect, useState, ReactNode} from 'react';
import messaging from '@react-native-firebase/messaging';
import notifee, {EventType} from 'notifee';
import {Notification, NotificationType} from '@/types';
import {apiClient} from '@/services/apiClient';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  fcmToken: string | null;
  requestPermission: () => Promise<boolean>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  subscribeToTopic: (topic: string) => Promise<void>;
  unsubscribeFromTopic: (topic: string) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({children}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  useEffect(() => {
    initializeNotifications();
    setupNotificationListeners();
    fetchNotifications();
  }, []);

  useEffect(() => {
    // Update unread count when notifications change
    const count = notifications.filter(n => !n.isRead).length;
    setUnreadCount(count);
  }, [notifications]);

  const initializeNotifications = async () => {
    try {
      // Get FCM token
      const token = await messaging().getToken();
      setFcmToken(token);
      
      // Send token to backend
      if (token) {
        await registerFCMToken(token);
      }

      // Listen for token refresh
      messaging().onTokenRefresh(async (newToken) => {
        setFcmToken(newToken);
        await registerFCMToken(newToken);
      });

    } catch (error) {
      console.error('Notification initialization error:', error);
    }
  };

  const setupNotificationListeners = () => {
    // Foreground message handler
    const unsubscribeForeground = messaging().onMessage(async remoteMessage => {
      console.log('Foreground message received:', remoteMessage);
      
      if (remoteMessage.notification) {
        // Add to local notifications list
        const notification: Notification = {
          id: remoteMessage.messageId || Date.now().toString(),
          type: (remoteMessage.data?.type as NotificationType) || 'general',
          title: remoteMessage.notification.title || '',
          body: remoteMessage.notification.body || '',
          data: remoteMessage.data,
          isRead: false,
          createdAt: new Date().toISOString(),
        };

        setNotifications(prev => [notification, ...prev]);

        // Display local notification
        await notifee.displayNotification({
          title: notification.title,
          body: notification.body,
          data: notification.data,
          android: {
            channelId: getChannelId(notification.type),
            smallIcon: 'ic_notification',
            pressAction: {
              id: 'default',
              launchActivity: 'default',
            },
          },
          ios: {
            sound: 'default',
          },
        });
      }
    });

    // Background message handler
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Background message received:', remoteMessage);
      // Handle background message processing
    });

    // Notification opened handler
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification opened app:', remoteMessage);
      handleNotificationOpen(remoteMessage);
    });

    // App opened from quit state
    messaging().getInitialNotification().then(remoteMessage => {
      if (remoteMessage) {
        console.log('App opened from quit state:', remoteMessage);
        handleNotificationOpen(remoteMessage);
      }
    });

    // Notifee event handler
    notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS) {
        console.log('Local notification pressed:', detail.notification);
        handleLocalNotificationPress(detail.notification);
      }
    });

    return () => {
      unsubscribeForeground();
    };
  };

  const handleNotificationOpen = (remoteMessage: any) => {
    const {data} = remoteMessage;
    
    // Navigate based on notification type
    if (data?.type === 'booking' && data?.bookingId) {
      // Navigate to booking details
      // NavigationService.navigate('BookingDetails', {bookingId: data.bookingId});
    } else if (data?.type === 'chat' && data?.chatId) {
      // Navigate to chat
      // NavigationService.navigate('Chat', {chatId: data.chatId});
    }
  };

  const handleLocalNotificationPress = (notification: any) => {
    const {data} = notification;
    handleNotificationOpen({data});
  };

  const requestPermission = async (): Promise<boolean> => {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      return enabled;
    } catch (error) {
      console.error('Permission request error:', error);
      return false;
    }
  };

  const registerFCMToken = async (token: string) => {
    try {
      await apiClient.post('/notifications/register-token', {
        token,
        platform: 'mobile',
      });
    } catch (error) {
      console.error('FCM token registration error:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await apiClient.get('/notifications');
      if (response.data.success) {
        setNotifications(response.data.data || []);
      }
    } catch (error) {
      console.error('Fetch notifications error:', error);
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await apiClient.patch(`/notifications/${notificationId}/read`);
      
      setNotifications(prev =>
        prev.map(n =>
          n.id === notificationId ? {...n, isRead: true} : n
        )
      );
    } catch (error) {
      console.error('Mark as read error:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await apiClient.patch('/notifications/read-all');
      
      setNotifications(prev =>
        prev.map(n => ({...n, isRead: true}))
      );
    } catch (error) {
      console.error('Mark all as read error:', error);
    }
  };

  const deleteNotification = async (notificationId: string) => {
    try {
      await apiClient.delete(`/notifications/${notificationId}`);
      
      setNotifications(prev =>
        prev.filter(n => n.id !== notificationId)
      );
    } catch (error) {
      console.error('Delete notification error:', error);
    }
  };

  const clearAllNotifications = async () => {
    try {
      await apiClient.delete('/notifications');
      setNotifications([]);
    } catch (error) {
      console.error('Clear all notifications error:', error);
    }
  };

  const subscribeToTopic = async (topic: string) => {
    try {
      await messaging().subscribeToTopic(topic);
      console.log(`Subscribed to topic: ${topic}`);
    } catch (error) {
      console.error('Subscribe to topic error:', error);
    }
  };

  const unsubscribeFromTopic = async (topic: string) => {
    try {
      await messaging().unsubscribeFromTopic(topic);
      console.log(`Unsubscribed from topic: ${topic}`);
    } catch (error) {
      console.error('Unsubscribe from topic error:', error);
    }
  };

  const getChannelId = (notificationType: NotificationType): string => {
    switch (notificationType) {
      case 'booking_confirmed':
      case 'booking_cancelled':
      case 'worker_assigned':
      case 'service_started':
      case 'service_completed':
        return 'omw_bookings';
      case 'payment_received':
        return 'omw_payments';
      default:
        return 'omw_general';
    }
  };

  const contextValue: NotificationContextType = {
    notifications,
    unreadCount,
    fcmToken,
    requestPermission,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    subscribeToTopic,
    unsubscribeFromTopic,
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
