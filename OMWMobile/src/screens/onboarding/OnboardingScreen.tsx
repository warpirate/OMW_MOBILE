import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import PagerView from 'react-native-pager-view';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '@/theme/colors';
import {useNavigation} from '@react-navigation/native';

const {width, height} = Dimensions.get('window');

interface OnboardingData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: any;
  backgroundColor: string[];
}

const onboardingData: OnboardingData[] = [
  {
    id: 1,
    title: 'Welcome to OMW',
    subtitle: 'On My Way',
    description: 'Your one-stop solution for home services and transportation. Book services, hire professionals, and get rides - all in one app.',
    image: require('@/assets/images/onboarding-1.png'),
    backgroundColor: colors.gradientPrimary,
  },
  {
    id: 2,
    title: 'Home Services',
    subtitle: 'Professional Care',
    description: 'From cleaning and repairs to beauty services and tutoring - find verified professionals for all your home service needs.',
    image: require('@/assets/images/onboarding-2.png'),
    backgroundColor: colors.gradientSecondary,
  },
  {
    id: 3,
    title: 'Transportation',
    subtitle: 'Quick & Reliable',
    description: 'Need a ride? Our drivers are ready to take you anywhere, anytime. Safe, fast, and affordable transportation.',
    image: require('@/assets/images/onboarding-3.png'),
    backgroundColor: colors.gradientPrimary,
  },
  {
    id: 4,
    title: 'Real-time Tracking',
    subtitle: 'Stay Updated',
    description: 'Track your service provider or driver in real-time. Get live updates and communicate directly through the app.',
    image: require('@/assets/images/onboarding-4.png'),
    backgroundColor: colors.gradientSecondary,
  },
];

const OnboardingScreen: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const pagerRef = useRef<PagerView>(null);
  const navigation = useNavigation();

  const onPageSelected = (e: any) => {
    setCurrentPage(e.nativeEvent.position);
  };

  const nextPage = () => {
    if (currentPage < onboardingData.length - 1) {
      pagerRef.current?.setPage(currentPage + 1);
    } else {
      // Navigate to auth screen
      navigation.navigate('Auth' as never);
    }
  };

  const skipOnboarding = () => {
    navigation.navigate('Auth' as never);
  };

  const renderPage = (item: OnboardingData) => (
    <LinearGradient
      key={item.id}
      colors={item.backgroundColor}
      style={styles.page}
    >
      <View style={styles.content}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    </LinearGradient>
  );

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {onboardingData.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            {
              backgroundColor: index === currentPage ? colors.textOnPrimary : 'rgba(255, 255, 255, 0.5)',
              width: index === currentPage ? 20 : 8,
            },
          ]}
        />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={skipOnboarding}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Pager View */}
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={0}
        onPageSelected={onPageSelected}
      >
        {onboardingData.map((item) => (
          <View key={item.id} style={styles.pageContainer}>
            {renderPage(item)}
          </View>
        ))}
      </PagerView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {renderDots()}
        
        <TouchableOpacity style={styles.nextButton} onPress={nextPage}>
          <Text style={styles.nextButtonText}>
            {currentPage === onboardingData.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: {
    color: colors.textOnPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  pagerView: {
    flex: 1,
  },
  pageContainer: {
    flex: 1,
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  image: {
    width: width * 0.7,
    height: height * 0.3,
    marginBottom: 40,
  },
  textContainer: {
    alignItems: 'center',
    maxWidth: width * 0.8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: colors.textOnPrimary,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  description: {
    fontSize: 16,
    color: colors.textOnPrimary,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
  bottomSection: {
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  nextButton: {
    backgroundColor: colors.textOnPrimary,
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
  },
  nextButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default OnboardingScreen;
