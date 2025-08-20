import React, {createContext, useContext, useEffect, useState, ReactNode} from 'react';
import Geolocation from 'react-native-geolocation-service';
import BackgroundGeolocation from 'react-native-background-geolocation';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import {Platform, AppState} from 'react-native';
import {Location} from '@/types';
import {apiClient} from '@/services/apiClient';
import {useAuth} from './AuthContext';

interface LocationContextType {
  currentLocation: Location | null;
  isLocationEnabled: boolean;
  isLoading: boolean;
  accuracy: number;
  hasLocationPermission: boolean;
  isTracking: boolean;
  requestLocationPermission: () => Promise<boolean>;
  getCurrentLocation: () => Promise<Location | null>;
  startLocationTracking: () => Promise<void>;
  stopLocationTracking: () => Promise<void>;
  watchLocation: (callback: (location: Location) => void) => number;
  clearLocationWatch: (watchId: number) => void;
  calculateDistance: (from: Location, to: Location) => number;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

interface LocationProviderProps {
  children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({children}) => {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [accuracy, setAccuracy] = useState(0);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  
  const {user, isDriver, isWorker} = useAuth();

  useEffect(() => {
    checkLocationPermission();
    initializeBackgroundGeolocation();
  }, []);

  useEffect(() => {
    // Start/stop location tracking based on user role and app state
    const handleAppStateChange = (event: any) => {
      if (event.name === 'active' && (isDriver() || isWorker())) {
        startLocationTracking();
      } else if (event.name === 'background') {
        // Keep tracking for drivers/workers when they're actively working
        if (isDriver() || isWorker()) {
          // Continue background tracking
        } else {
          stopLocationTracking();
        }
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, [user, isDriver, isWorker]);

  const checkLocationPermission = async () => {
    try {
      let permission;
      
      if (Platform.OS === 'android') {
        permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      } else {
        permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
      }

      const result = await check(permission);
      setIsLocationEnabled(result === RESULTS.GRANTED);
      
      if (result === RESULTS.GRANTED) {
        getCurrentLocation();
      }
    } catch (error) {
      console.error('Location permission check error:', error);
    }
  };

  const requestLocationPermission = async (): Promise<boolean> => {
    try {
      let permission;
      
      if (Platform.OS === 'android') {
        permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      } else {
        permission = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
      }

      const result = await request(permission);
      const granted = result === RESULTS.GRANTED;
      
      setIsLocationEnabled(granted);
      
      if (granted) {
        getCurrentLocation();
      }
      
      return granted;
    } catch (error) {
      console.error('Location permission request error:', error);
      return false;
    }
  };

  const getCurrentLocation = async (): Promise<Location | null> => {
    if (!isLocationEnabled) {
      return null;
    }

    setIsLoading(true);

    return new Promise((resolve) => {
      Geolocation.getCurrentPosition(
        (position: any) => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          
          setCurrentLocation(location);
          setAccuracy(position.coords.accuracy);
          setIsLoading(false);
          
          // Send location to backend if user is driver/worker
          if ((isDriver() || isWorker()) && user) {
            updateLocationOnServer(location);
          }
          
          resolve(location);
        },
        (error: any) => {
          console.error('Get current location error:', error);
          setIsLoading(false);
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  };

  const startLocationTracking = async (): Promise<void> => {
    if (!isLocationEnabled || watchId !== null) {
      return;
    }

    try {
      const id = Geolocation.watchPosition(
        (position: any) => {
          const location: Location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
          
          setCurrentLocation(location);
          setAccuracy(position.coords.accuracy);
          
          // Send location to backend for drivers/workers
          if ((isDriver() || isWorker()) && user) {
            updateLocationOnServer(location);
          }
        },
        (error: any) => {
          console.error('Location tracking error:', error);
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 10, // Update every 10 meters
          interval: 5000, // Update every 5 seconds
          fastestInterval: 2000,
        }
      );
      
      setWatchId(id);
      
      // Start background geolocation for drivers/workers
      if (isDriver() || isWorker()) {
        await BackgroundGeolocation.start();
      }
      
    } catch (error) {
      console.error('Start location tracking error:', error);
    }
  };

  const stopLocationTracking = async (): Promise<void> => {
    if (watchId !== null) {
      Geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    
    try {
      await BackgroundGeolocation.stop();
    } catch (error) {
      console.error('Stop background geolocation error:', error);
    }
  };

  const watchLocation = (callback: (location: Location) => void): number => {
    return Geolocation.watchPosition(
      (position: any) => {
        const location: Location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        callback(location);
      },
      (error: any) => {
        console.error('Location watch error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 5,
        interval: 3000,
      }
    );
  };

  const clearLocationWatch = (watchId: number): void => {
    Geolocation.clearWatch(watchId);
  };

  const calculateDistance = (from: Location, to: Location): number => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (to.latitude - from.latitude) * Math.PI / 180;
    const dLon = (to.longitude - from.longitude) * Math.PI / 180;
    
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(from.latitude * Math.PI / 180) * Math.cos(to.latitude * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
      
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c; // Distance in km
    
    return distance * 1000; // Return in meters
  };

  const updateLocationOnServer = async (location: Location) => {
    try {
      await apiClient.post('/location/update', {
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Update location on server error:', error);
    }
  };

  const initializeBackgroundGeolocation = async () => {
    try {
      await BackgroundGeolocation.ready({
        // Geolocation Config
        desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
        distanceFilter: 10,
        // Activity Recognition
        stopTimeout: 1,
        // Application config
        debug: __DEV__,
        logLevel: __DEV__ ? BackgroundGeolocation.LOG_LEVEL_VERBOSE : BackgroundGeolocation.LOG_LEVEL_OFF,
        enableHeadless: true,
        // HTTP / Persistence config
        url: `${apiClient.getBaseURL()}/location/track`,
        batchSync: false,
        autoSync: true,
      });

      // Event listeners
      BackgroundGeolocation.onLocation((location: any) => {
        const loc: Location = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setCurrentLocation(loc);
      });

      BackgroundGeolocation.onMotionChange((event: any) => {
        console.log('Motion change:', event.isMoving ? 'moving' : 'stationary');
      });

    } catch (error) {
      console.error('Background geolocation initialization error:', error);
    }
  };

  const contextValue: LocationContextType = {
    currentLocation,
    isLocationEnabled,
    isLoading,
    accuracy,
    hasLocationPermission,
    isTracking,
    requestLocationPermission,
    getCurrentLocation,
    startLocationTracking,
    stopLocationTracking,
    watchLocation,
    clearLocationWatch,
    calculateDistance,
  };

  return (
    <LocationContext.Provider value={contextValue}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = (): LocationContextType => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
