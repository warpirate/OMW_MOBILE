import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  Image,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

import {useAuth} from '@/contexts/AuthContext';
import {useLocation} from '@/contexts/LocationContext';
import {useNotifications} from '@/contexts/NotificationContext';
import {colors} from '@/theme/colors';
import {Service, Booking} from '@/types';

const {width} = Dimensions.get('window');

const CustomerHomeScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  
  const navigation = useNavigation();
  const {user} = useAuth();
  const {currentLocation, requestLocationPermission} = useLocation();
  const {unreadCount} = useNotifications();

  useEffect(() => {
    loadHomeData();
    checkLocationPermission();
  }, []);

  const loadHomeData = async () => {
    try {
      // Load featured services and recent bookings
      // This would typically come from API calls
      setFeaturedServices([
        {
          id: '1',
          name: 'House Cleaning',
          description: 'Professional home cleaning service',
          category: 'Cleaning',
          basePrice: 500,
          duration: 120,
          isActive: true,
        },
        {
          id: '2',
          name: 'AC Repair',
          description: 'Air conditioning repair and maintenance',
          category: 'Repair',
          basePrice: 800,
          duration: 90,
          isActive: true,
        },
        {
          id: '3',
          name: 'Quick Ride',
          description: 'Fast and reliable transportation',
          category: 'Transportation',
          basePrice: 50,
          duration: 30,
          isActive: true,
        },
      ]);
    } catch (error) {
      console.error('Error loading home data:', error);
    }
  };

  const checkLocationPermission = async () => {
    if (!currentLocation) {
      await requestLocationPermission();
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHomeData();
    setRefreshing(false);
  };

  const navigateToServices = () => {
    navigation.navigate('Services' as never);
  };

  const navigateToNotifications = () => {
    navigation.navigate('NotificationHistory' as never);
  };

  const navigateToServiceDetails = (serviceId: string) => {
    navigation.navigate('ServiceDetails' as never, {serviceId});
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.userInfo}>
        <Text style={styles.greeting}>{getGreeting()}</Text>
        <Text style={styles.userName}>{user?.firstName || 'User'}</Text>
      </View>
      <TouchableOpacity 
        style={styles.notificationButton} 
        onPress={navigateToNotifications}
      >
        <Icon name="notifications" size={24} color={colors.text} />
        {unreadCount > 0 && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  const renderLocationCard = () => (
    <View style={styles.locationCard}>
      <Icon name="location-on" size={20} color={colors.primary} />
      <Text style={styles.locationText}>
        {currentLocation ? 'Current Location' : 'Location not available'}
      </Text>
      <TouchableOpacity onPress={checkLocationPermission}>
        <Icon name="gps-fixed" size={20} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActions}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity style={styles.quickActionItem} onPress={navigateToServices}>
          <LinearGradient colors={colors.gradientPrimary} style={styles.quickActionIcon}>
            <Icon name="cleaning-services" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Home Services</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionItem} onPress={navigateToServices}>
          <LinearGradient colors={colors.gradientSecondary} style={styles.quickActionIcon}>
            <Icon name="directions-car" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Book Ride</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionItem} onPress={navigateToServices}>
          <LinearGradient colors={colors.gradientPrimary} style={styles.quickActionIcon}>
            <Icon name="build" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
          <Text style={styles.quickActionText}>Repairs</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.quickActionItem} onPress={navigateToServices}>
          <LinearGradient colors={colors.gradientSecondary} style={styles.quickActionIcon}>
            <Icon name="more-horiz" size={24} color={colors.textOnPrimary} />
          </LinearGradient>
          <Text style={styles.quickActionText}>More</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderFeaturedServices = () => (
    <View style={styles.featuredServices}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Services</Text>
        <TouchableOpacity onPress={navigateToServices}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.featuredServicesScroll}
      >
        {featuredServices.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={styles.serviceCard}
            onPress={() => navigateToServiceDetails(service.id)}
          >
            <Image
              source={{uri: `https://picsum.photos/200/120?random=${service.id}`}}
              style={styles.serviceImage}
            />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.serviceDescription} numberOfLines={2}>
                {service.description}
              </Text>
              <View style={styles.serviceFooter}>
                <Text style={styles.servicePrice}>₹{service.basePrice}</Text>
                <View style={styles.serviceDuration}>
                  <Icon name="access-time" size={12} color={colors.textSecondary} />
                  <Text style={styles.serviceDurationText}>{service.duration}min</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderPromoBanner = () => (
    <LinearGradient colors={colors.gradientSecondary} style={styles.promoBanner}>
      <View style={styles.promoContent}>
        <Text style={styles.promoTitle}>Special Offer!</Text>
        <Text style={styles.promoSubtitle}>Get 20% off on your first booking</Text>
        <TouchableOpacity style={styles.promoButton}>
          <Text style={styles.promoButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
      <Image
        source={{uri: 'https://picsum.photos/120/80?random=promo'}}
        style={styles.promoImage}
      />
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {renderLocationCard()}
        {renderQuickActions()}
        {renderPromoBanner()}
        {renderFeaturedServices()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.background,
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 2,
  },
  notificationButton: {
    position: 'relative',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: colors.textOnPrimary,
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
  },
  locationText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: colors.text,
  },
  quickActions: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    alignItems: 'center',
    width: (width - 60) / 4,
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
  },
  promoBanner: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  promoContent: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 14,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginBottom: 12,
  },
  promoButton: {
    backgroundColor: colors.textOnPrimary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary,
  },
  promoImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
  },
  featuredServices: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  featuredServicesScroll: {
    paddingRight: 20,
  },
  serviceCard: {
    width: 180,
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginRight: 16,
    overflow: 'hidden',
  },
  serviceImage: {
    width: '100%',
    height: 100,
  },
  serviceInfo: {
    padding: 12,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  serviceDuration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceDurationText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 2,
  },
});

export default CustomerHomeScreen;
