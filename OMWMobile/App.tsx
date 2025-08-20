/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import SplashScreen from 'react-native-splash-screen';
import { NetworkProvider } from 'react-native-offline';
import codePush from 'react-native-code-push';

import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/contexts/AuthContext';
import { NotificationProvider } from './src/contexts/NotificationContext';
import { LocationProvider } from './src/contexts/LocationContext';
import { SocketProvider } from './src/contexts/SocketContext';
import { useAuthStore } from './src/store/authStore';
import type { AuthStore } from './src/store/authStore';
import { initializeServices } from './src/services/initServices';
import { toastConfig } from './src/config/toastConfig';
import { colors } from './src/theme/colors';

const App: React.FC = () => {
  const initialize = useAuthStore((state: AuthStore) => state.initialize);

  useEffect(() => {
    const init = async () => {
      try {
        // Initialize services
        await initializeServices();
        
        // Initialize auth state
        await initialize();
        
        // Hide splash screen after a delay
        setTimeout(() => {
          SplashScreen.hide();
        }, 2000);
      } catch (error) {
        console.error('App initialization error:', error);
        SplashScreen.hide();
      }
    };

    init();
  }, [initialize]);

  return (
    <SafeAreaProvider>
      <NetworkProvider>
        <AuthProvider>
          <NotificationProvider>
            <LocationProvider>
              <SocketProvider>
                <NavigationContainer>
                  <StatusBar
                    barStyle="dark-content"
                    backgroundColor={colors.background}
                  />
                  <RootNavigator />
                  <Toast config={toastConfig} />
                </NavigationContainer>
              </SocketProvider>
            </LocationProvider>
          </NotificationProvider>
        </AuthProvider>
      </NetworkProvider>
    </SafeAreaProvider>
  );
};

// CodePush configuration for OTA updates
const codePushOptions = {
  checkFrequency: codePush.CheckFrequency.ON_APP_RESUME,
  installMode: codePush.InstallMode.ON_NEXT_RESUME,
  minimumBackgroundDuration: 60000,
};

export default codePush(codePushOptions)(App);
