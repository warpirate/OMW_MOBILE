import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';

import {useAuth} from '@/contexts/AuthContext';
import {useLocation} from '@/contexts/LocationContext';
import {colors} from '@/theme/colors';
import CustomButton from '@/components/common/CustomButton';

const WorkerDashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [todayStats, setTodayStats] = useState({
    bookings: 0,
    earnings: 0,
    hours: 0,
    rating: 0,
  });

  const navigation = useNavigation();
  const {user} = useAuth();
  const {currentLocation, hasLocationPermission} = useLocation();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load worker stats from API
      // Mock data for demo
      setTodayStats({
        bookings: 3,
        earnings: 1250,
        hours: 6.5,
        rating: 4.8,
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

  const renderStatusCard = () => (
    <View style={styles.statusCard}>
      <View style={styles.statusHeader}>
        <View style={[styles.statusIndicator, isOnline ? styles.onlineIndicator : styles.offlineIndicator]} />
        <Text style={styles.statusTitle}>
          {isOnline ? 'You are Online' : 'You are Offline'}
        </Text>
      </View>
      
      <Text style={styles.statusSubtitle}>
        {isOnline ? 'Ready to receive bookings' : 'Not receiving bookings'}
      </Text>
      
      <CustomButton
        title={isOnline ? 'Go Offline' : 'Go Online'}
        onPress={toggleOnlineStatus}
        variant={isOnline ? 'outline' : 'primary'}
        style={styles.statusButton}
      />
    </View>
  );

  const renderStatsGrid = () => (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Icon name="work" size={24} color={colors.primary} />
        <Text style={styles.statValue}>{todayStats.bookings}</Text>
        <Text style={styles.statLabel}>Bookings</Text>
      </View>
      
      <View style={styles.statCard}>
        <Icon name="attach-money" size={24} color={colors.success} />
        <Text style={styles.statValue}>₹{todayStats.earnings}</Text>
        <Text style={styles.statLabel}>Earnings</Text>
      </View>
      
      <View style={styles.statCard}>
        <Icon name="access-time" size={24} color={colors.info} />
        <Text style={styles.statValue}>{todayStats.hours}h</Text>
        <Text style={styles.statLabel}>Hours</Text>
      </View>
      
      <View style={styles.statCard}>
        <Icon name="star" size={24} color={colors.warning} />
        <Text style={styles.statValue}>{todayStats.rating}</Text>
        <Text style={styles.statLabel}>Rating</Text>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.quickActions}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      
      <TouchableOpacity 
        style={styles.actionItem}
        onPress={() => navigation.navigate('WorkerBookings' as never)}
      >
        <Icon name="event" size={24} color={colors.primary} />
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>View Bookings</Text>
          <Text style={styles.actionSubtitle}>Check your upcoming services</Text>
        </View>
        <Icon name="chevron-right" size={24} color={colors.textTertiary} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionItem}
        onPress={() => navigation.navigate('WorkerEarnings' as never)}
      >
        <Icon name="account-balance-wallet" size={24} color={colors.success} />
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Earnings</Text>
          <Text style={styles.actionSubtitle}>View your income details</Text>
        </View>
        <Icon name="chevron-right" size={24} color={colors.textTertiary} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.actionItem}
        onPress={() => navigation.navigate('Settings' as never)}
      >
        <Icon name="settings" size={24} color={colors.textSecondary} />
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Settings</Text>
          <Text style={styles.actionSubtitle}>Manage your preferences</Text>
        </View>
        <Icon name="chevron-right" size={24} color={colors.textTertiary} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.firstName}!</Text>
          <Text style={styles.subtitle}>Ready to earn today?</Text>
        </View>
        <TouchableOpacity 
          style={styles.notificationButton}
          onPress={() => navigation.navigate('Notifications' as never)}
        >
          <Icon name="notifications" size={24} color={colors.text} />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderStatusCard()}
        {renderStatsGrid()}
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
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
    marginBottom: 16,
  },
  statusButton: {
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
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
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  quickActions: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  actionContent: {
    flex: 1,
    marginLeft: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  actionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default WorkerDashboardScreen;
