import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';

import {useAuth} from '@/contexts/AuthContext';
import {useLocation} from '@/contexts/LocationContext';
import {colors} from '@/theme/colors';
import CustomButton from '@/components/common/CustomButton';

const DriverDashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [acceptingRides, setAcceptingRides] = useState(true);
  const [todayStats, setTodayStats] = useState({
    trips: 0,
    earnings: 0,
    hours: 0,
    rating: 0,
    distance: 0,
  });

  const navigation = useNavigation();
  const {user} = useAuth();
  const {currentLocation, hasLocationPermission, isTracking} = useLocation();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load driver stats from API
      // Mock data for demo
      setTodayStats({
        trips: 12,
        earnings: 2850,
        hours: 8.5,
        rating: 4.9,
        distance: 156,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const toggleOnlineStatus = () => {
    if (!hasLocationPermission) {
      Alert.alert(
        'Location Required',
        'Please enable location services to go online.',
        [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Enable', onPress: () => navigation.navigate('Settings' as never)},
        ]
      );
      return;
    }

    setIsOnline(!isOnline);
    // Update online status via API
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Hi, {user?.firstName}!</Text>
        <Text style={styles.subtitle}>Drive safe, earn more</Text>
      </View>
      <View style={styles.headerActions}>
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => navigation.navigate('Notifications' as never)}
        >
          <Icon name="notifications" size={24} color={colors.text} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>2</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStatusCard = () => (
    <View style={styles.statusCard}>
      <View style={styles.statusRow}>
        <View style={styles.statusInfo}>
          <View style={styles.statusHeader}>
            <View style={[styles.statusIndicator, isOnline ? styles.onlineIndicator : styles.offlineIndicator]} />
            <Text style={styles.statusTitle}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>
          <Text style={styles.statusSubtitle}>
            {isOnline ? 'Ready for rides' : 'Not accepting rides'}
          </Text>
        </View>
        
        <Switch
          value={isOnline}
          onValueChange={toggleOnlineStatus}
          trackColor={{false: colors.disabled, true: colors.success}}
          thumbColor={isOnline ? colors.textOnPrimary : colors.textTertiary}
        />
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>Accepting Rides</Text>
        <Switch
          value={acceptingRides}
          onValueChange={setAcceptingRides}
          disabled={!isOnline}
          trackColor={{false: colors.disabled, true: colors.primary}}
          thumbColor={acceptingRides ? colors.textOnPrimary : colors.textTertiary}
        />
      </View>
    </View>
  );

  const renderEarningsCard = () => (
    <View style={styles.earningsCard}>
      <View style={styles.earningsHeader}>
        <Text style={styles.earningsTitle}>Today's Earnings</Text>
        <TouchableOpacity onPress={() => navigation.navigate('DriverEarnings' as never)}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.earningsAmount}>₹{todayStats.earnings.toLocaleString()}</Text>
      
      <View style={styles.earningsStats}>
        <View style={styles.earningsStat}>
          <Text style={styles.earningsStatValue}>{todayStats.trips}</Text>
          <Text style={styles.earningsStatLabel}>Trips</Text>
        </View>
        <View style={styles.earningsStat}>
          <Text style={styles.earningsStatValue}>{todayStats.hours}h</Text>
          <Text style={styles.earningsStatLabel}>Online</Text>
        </View>
        <View style={styles.earningsStat}>
          <Text style={styles.earningsStatValue}>{todayStats.distance}km</Text>
          <Text style={styles.earningsStatLabel}>Distance</Text>
        </View>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActions}>
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('DriverRides' as never)}
      >
        <Icon name="drive-eta" size={32} color={colors.primary} />
        <Text style={styles.actionTitle}>My Rides</Text>
        <Text style={styles.actionSubtitle}>View completed rides</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('DriverEarnings' as never)}
      >
        <Icon name="account-balance-wallet" size={32} color={colors.success} />
        <Text style={styles.actionTitle}>Earnings</Text>
        <Text style={styles.actionSubtitle}>Detailed income report</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('Settings' as never)}
      >
        <Icon name="person" size={32} color={colors.info} />
        <Text style={styles.actionTitle}>Profile</Text>
        <Text style={styles.actionSubtitle}>Update your info</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionCard}
        onPress={() => navigation.navigate('Help' as never)}
      >
        <Icon name="help" size={32} color={colors.warning} />
        <Text style={styles.actionTitle}>Help</Text>
        <Text style={styles.actionSubtitle}>Support & FAQ</Text>
      </TouchableOpacity>
    </View>
  );

  const renderRatingCard = () => (
    <View style={styles.ratingCard}>
      <View style={styles.ratingHeader}>
        <Icon name="star" size={24} color={colors.warning} />
        <Text style={styles.ratingTitle}>Your Rating</Text>
      </View>
      
      <Text style={styles.ratingValue}>{todayStats.rating}</Text>
      <Text style={styles.ratingSubtitle}>Keep up the great service!</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderStatusCard()}
        {renderEarningsCard()}
        {renderRatingCard()}
        {renderQuickActions()}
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
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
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
    top: 0,
    right: 0,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  onlineIndicator: {
    backgroundColor: colors.success,
  },
  offlineIndicator: {
    backgroundColor: colors.textTertiary,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  statusSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  earningsCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  earningsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  earningsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.primary,
  },
  earningsAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.success,
    marginBottom: 16,
  },
  earningsStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  earningsStat: {
    alignItems: 'center',
  },
  earningsStatValue: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  earningsStatLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  ratingCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ratingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ratingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginLeft: 8,
  },
  ratingValue: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.warning,
  },
  ratingSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actionCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 12,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});

export default DriverDashboardScreen;
