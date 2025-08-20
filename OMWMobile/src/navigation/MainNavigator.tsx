import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAuth} from '@/contexts/AuthContext';

import CustomerNavigator from './CustomerNavigator';
import WorkerNavigator from './WorkerNavigator';
import DriverNavigator from './DriverNavigator';
import AdminNavigator from './AdminNavigator';
import LoadingScreen from '@/screens/common/LoadingScreen';

const Stack = createNativeStackNavigator();

const MainNavigator: React.FC = () => {
  const {user, isCustomer, isWorker, isDriver, isAdmin, isSuperAdmin} = useAuth();

  if (!user) {
    return <LoadingScreen />;
  }

  // Determine which navigator to show based on user role
  const getRoleNavigator = () => {
    if (isCustomer()) {
      return <Stack.Screen name="Customer" component={CustomerNavigator} />;
    } else if (isWorker()) {
      return <Stack.Screen name="Worker" component={WorkerNavigator} />;
    } else if (isDriver()) {
      return <Stack.Screen name="Driver" component={DriverNavigator} />;
    } else if (isAdmin() || isSuperAdmin()) {
      return <Stack.Screen name="Admin" component={AdminNavigator} />;
    } else {
      // Default to customer if no role is detected
      return <Stack.Screen name="Customer" component={CustomerNavigator} />;
    }
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      {getRoleNavigator()}
    </Stack.Navigator>
  );
};

export default MainNavigator;
