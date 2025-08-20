import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {AdminStackParamList} from '@/types';
import {colors} from '@/theme/colors';

// Admin Screens
import AdminDashboardScreen from '@/screens/admin/AdminDashboardScreen';
import UsersScreen from '@/screens/admin/UsersScreen';
import BookingsScreen from '@/screens/admin/BookingsScreen';
import ServicesScreen from '@/screens/admin/ServicesScreen';
import ReportsScreen from '@/screens/admin/ReportsScreen';
import SettingsScreen from '@/screens/common/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<AdminStackParamList>();

// Dashboard Stack Navigator
const DashboardStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Dashboard" component={AdminDashboardScreen} />
  </Stack.Navigator>
);

// Users Stack Navigator
const UsersStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Users" component={UsersScreen} />
  </Stack.Navigator>
);

// Bookings Stack Navigator
const BookingsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Bookings" component={BookingsScreen} />
  </Stack.Navigator>
);

// Services Stack Navigator
const ServicesStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Services" component={ServicesScreen} />
  </Stack.Navigator>
);

// Reports Stack Navigator
const ReportsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Reports" component={ReportsScreen} />
  </Stack.Navigator>
);

// Settings Stack Navigator
const SettingsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Settings" component={SettingsScreen} />
  </Stack.Navigator>
);

const AdminNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'DashboardTab':
              iconName = 'dashboard';
              break;
            case 'UsersTab':
              iconName = 'people';
              break;
            case 'BookingsTab':
              iconName = 'assignment';
              break;
            case 'ServicesTab':
              iconName = 'build';
              break;
            case 'ReportsTab':
              iconName = 'analytics';
              break;
            case 'SettingsTab':
              iconName = 'settings';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.admin,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 10,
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
        name="UsersTab"
        component={UsersStackNavigator}
        options={{
          tabBarLabel: 'Users',
        }}
      />
      <Tab.Screen
        name="BookingsTab"
        component={BookingsStackNavigator}
        options={{
          tabBarLabel: 'Bookings',
        }}
      />
      <Tab.Screen
        name="ServicesTab"
        component={ServicesStackNavigator}
        options={{
          tabBarLabel: 'Services',
        }}
      />
      <Tab.Screen
        name="ReportsTab"
        component={ReportsStackNavigator}
        options={{
          tabBarLabel: 'Reports',
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStackNavigator}
        options={{
          tabBarLabel: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
};

export default AdminNavigator;
