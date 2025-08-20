import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {CustomerStackParamList} from '@/types';
import {colors} from '@/theme/colors';

// Customer Screens
import CustomerHomeScreen from '@/screens/customer/CustomerHomeScreen';
import ServicesScreen from '@/screens/customer/ServicesScreen';
import ServiceDetailsScreen from '@/screens/customer/ServiceDetailsScreen';
import BookingScreen from '@/screens/customer/BookingScreen';
import BookingConfirmationScreen from '@/screens/customer/BookingConfirmationScreen';
import BookingDetailsScreen from '@/screens/customer/BookingDetailsScreen';
import BookingTrackingScreen from '@/screens/customer/BookingTrackingScreen';
import CustomerProfileScreen from '@/screens/customer/CustomerProfileScreen';
import SettingsScreen from '@/screens/common/SettingsScreen';
import ChatScreen from '@/screens/common/ChatScreen';
import PaymentMethodsScreen from '@/screens/customer/PaymentMethodsScreen';
import AddressesScreen from '@/screens/customer/AddressesScreen';
import NotificationHistoryScreen from '@/screens/common/NotificationHistoryScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<CustomerStackParamList>();

// Home Stack Navigator
const HomeStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Home" component={CustomerHomeScreen} />
    <Stack.Screen name="Services" component={ServicesScreen} />
    <Stack.Screen name="ServiceDetails" component={ServiceDetailsScreen} />
    <Stack.Screen name="Booking" component={BookingScreen} />
    <Stack.Screen name="BookingConfirmation" component={BookingConfirmationScreen} />
  </Stack.Navigator>
);

// Bookings Stack Navigator
const BookingsStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
    <Stack.Screen name="BookingTracking" component={BookingTrackingScreen} />
    <Stack.Screen name="Chat" component={ChatScreen} />
  </Stack.Navigator>
);

// Profile Stack Navigator
const ProfileStackNavigator = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="Profile" component={CustomerProfileScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
    <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
    <Stack.Screen name="Addresses" component={AddressesScreen} />
    <Stack.Screen name="NotificationHistory" component={NotificationHistoryScreen} />
  </Stack.Navigator>
);

const CustomerNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = 'home';
              break;
            case 'BookingsTab':
              iconName = 'assignment';
              break;
            case 'ProfileTab':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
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
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Home',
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
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default CustomerNavigator;
