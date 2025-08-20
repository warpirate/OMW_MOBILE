import React from 'react';
import {View, StyleSheet, ActivityIndicator, Text, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '@/theme/colors';

const LoadingScreen: React.FC = () => {
  return (
    <LinearGradient
      colors={colors.gradientPrimary}
      style={styles.container}
    >
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/omw-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>OMW</Text>
        <Text style={styles.tagline}>On My Way</Text>
        
        <View style={styles.loadingContainer}>
          <ActivityIndicator 
            size="large" 
            color={colors.textOnPrimary}
            style={styles.loader}
          />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 16,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginBottom: 40,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loader: {
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
    color: colors.textOnPrimary,
    opacity: 0.8,
  },
});

export default LoadingScreen;
