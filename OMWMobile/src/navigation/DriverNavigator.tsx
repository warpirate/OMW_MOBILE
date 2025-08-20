import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {DriverStackParamList} from '@/types';
import {colors} from '@/theme/colors';

// Driver Screens
import DriverDashboardScreen from '@/screens/driver/DriverDashboardScreen';
import RideRequestsScreen from '@/screens/driver/RideRequestsScreen';
import RideDetailsScreen from '@/screens/driver/RideDetailsScreen';
import RideTrackingScreen from '@/screens/driver/RideTrackingScreen';
import DriverProfileScreen from '@/screens/driver/DriverProfileScreen';
import EarningsScreen from '@/screens/driver/EarningsScreen';
import VehicleScreen from '@/screens/driver/VehicleScreen';
import SettingsScreen from '@/screens/common/SettingsScreen';
import ChatScreen from '@/screens/common/ChatScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<DriverStackParamList>();

// Dashboard Stack Navigator
const DashboardStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Dashboard" component={DriverDashboardScreen} />
  </Stack.Navigator>
);

// Rides Stack Navigator
const RidesStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="RideRequests" component={RideRequestsScreen} />
    <Stack.Screen name="RideDetails" component={RideDetailsScreen} />
    <Stack.Screen name="RideTracking" component={RideTrackingScreen} />
    <Stack.Screen name="Chat" component={ChatScreen} />
  </Stack.Navigator>
);

// Earnings Stack Navigator
const EarningsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Earnings" component={EarningsScreen} />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Profile" component={DriverProfileScreen} />
    <Stack.Screen name="Vehicle" component={VehicleScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
  </Stack.Navigator>
);

const DriverNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'DashboardTab':
              iconName = 'dashboard';
              break;
            case 'RidesTab':
              iconName = 'directions-car';
              break;
            case 'EarningsTab':
              iconName = 'account-balance-wallet';
              break;
            case 'ProfileTab':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.driver,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="DashboardTab"
        component={DashboardStackNavigator}
        options={{
          tabBarLabel: 'Dashboard',
        }}
      />
      <Tab.Screen
        name="RidesTab"
        component={RidesStackNavigator}
        options={{
          tabBarLabel: 'Rides',
        }}
      />
      <Tab.Screen
        name="EarningsTab"
        component={EarningsStackNavigator}
        options={{
          tabBarLabel: 'Earnings',
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default DriverNavigator;
