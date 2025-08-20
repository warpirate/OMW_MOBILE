import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {WorkerStackParamList} from '@/types';
import {colors} from '@/theme/colors';

// Worker Screens
import WorkerDashboardScreen from '@/screens/worker/WorkerDashboardScreen';
import BookingsScreen from '@/screens/worker/BookingsScreen';
import BookingDetailsScreen from '@/screens/worker/BookingDetailsScreen';
import WorkerProfileScreen from '@/screens/worker/WorkerProfileScreen';
import EarningsScreen from '@/screens/worker/EarningsScreen';
import SettingsScreen from '@/screens/common/SettingsScreen';
import ChatScreen from '@/screens/common/ChatScreen';
import ServiceManagementScreen from '@/screens/worker/ServiceManagementScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<WorkerStackParamList>();

// Dashboard Stack Navigator
const DashboardStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Dashboard" component={WorkerDashboardScreen} />
    <Stack.Screen name="ServiceManagement" component={ServiceManagementScreen} />
  </Stack.Navigator>
);

// Bookings Stack Navigator
const BookingsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Bookings" component={BookingsScreen} />
    <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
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
    <Stack.Screen name="Profile" component={WorkerProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
  </Stack.Navigator>
);

const WorkerNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'DashboardTab':
              iconName = 'dashboard';
              break;
            case 'BookingsTab':
              iconName = 'assignment';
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
        tabBarActiveTintColor: colors.worker,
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
        name="BookingsTab"
        component={BookingsStackNavigator}
        options={{
          tabBarLabel: 'Jobs',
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

export default WorkerNavigator;
