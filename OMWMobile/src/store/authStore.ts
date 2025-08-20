import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';
import {AuthState, User, LoginForm, RegisterForm} from '@/types';
import {authService} from '@/services/authService';

export interface AuthStore extends AuthState {
  // Actions
  login: (credentials: LoginForm) => Promise<boolean>;
  register: (userData: RegisterForm) => Promise<boolean>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<boolean>;
  updateProfile: (updates: Partial<User>) => Promise<boolean>;
  initialize: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  
  // Getters
  hasRole: (role: string) => boolean;
  getCurrentUserRole: () => string | null;
  isCustomer: () => boolean;
  isWorker: () => boolean;
  isDriver: () => boolean;
  isAdmin: () => boolean;
  isSuperAdmin: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,
      refreshToken: null,

      // Actions
      login: async (credentials: LoginForm) => {
        set({isLoading: true});
        
        try {
          const response = await authService.login(credentials);
          
          if (response.success && response.data) {
            const {user, token, refreshToken} = response.data;
            
            // Store tokens securely
            await Keychain.setInternetCredentials(
              'OMW_AUTH_TOKENS',
              'token',
              JSON.stringify({token, refreshToken})
            );
            
            set({
              user,
              token,
              refreshToken,
              isAuthenticated: true,
              isLoading: false,
            });
            
            return true;
          }
          
          set({isLoading: false});
          return false;
        } catch (error) {
          console.error('Login error:', error);
          set({isLoading: false});
          return false;
        }
      },

      register: async (userData: RegisterForm) => {
        set({isLoading: true});
        
        try {
          const response = await authService.register(userData);
          
          if (response.success) {
            set({isLoading: false});
            return true;
          }
          
          set({isLoading: false});
          return false;
        } catch (error) {
          console.error('Registration error:', error);
          set({isLoading: false});
          return false;
        }
      },

      logout: async () => {
        set({isLoading: true});
        
        try {
          // Call logout API
          await authService.logout();
          
          // Clear stored tokens
          await Keychain.resetInternetCredentials('OMW_AUTH_TOKENS');
          
          // Reset state
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
        } catch (error) {
          console.error('Logout error:', error);
          // Reset state even if API call fails
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      refreshTokens: async () => {
        const {refreshToken} = get();
        
        if (!refreshToken) {
          return false;
        }
        
        try {
          const response = await authService.refreshToken(refreshToken);
          
          if (response.success && response.data) {
            const {token: newToken, refreshToken: newRefreshToken} = response.data;
            
            // Update stored tokens
            await Keychain.setInternetCredentials(
              'OMW_AUTH_TOKENS',
              'token',
              JSON.stringify({token: newToken, refreshToken: newRefreshToken})
            );
            
            set({
              token: newToken,
              refreshToken: newRefreshToken,
            });
            
            return true;
          }
          
          return false;
        } catch (error) {
          console.error('Token refresh error:', error);
          return false;
        }
      },

      updateProfile: async (updates: Partial<User>) => {
        const {user} = get();
        
        if (!user) return false;
        
        set({isLoading: true});
        
        try {
          const response = await authService.updateProfile(user.id, updates);
          
          if (response.success && response.data) {
            set({
              user: {...user, ...response.data},
              isLoading: false,
            });
            return true;
          }
          
          set({isLoading: false});
          return false;
        } catch (error) {
          console.error('Profile update error:', error);
          set({isLoading: false});
          return false;
        }
      },

      initialize: async () => {
        set({isLoading: true});
        
        try {
          // Try to retrieve stored tokens
          const credentials = await Keychain.getInternetCredentials('OMW_AUTH_TOKENS');
          
          if (credentials && credentials.password) {
            const {token, refreshToken} = JSON.parse(credentials.password);
            
            if (token) {
              // Verify token and get user profile
              const response = await authService.getProfile();
              
              if (response.success && response.data) {
                set({
                  user: response.data,
                  token,
                  refreshToken,
                  isAuthenticated: true,
                  isLoading: false,
                });
                return;
              }
            }
          }
          
          // No valid authentication found
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
        } catch (error) {
          console.error('Auth initialization error:', error);
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      setUser: (user: User | null) => {
        set({user});
      },

      setLoading: (loading: boolean) => {
        set({isLoading: loading});
      },

      // Getters
      hasRole: (role: string) => {
        const {user} = get();
        return user?.roles.some(r => r.name === role) ?? false;
      },

      getCurrentUserRole: () => {
        const {user} = get();
        return user?.roles[0]?.name ?? null;
      },

      isCustomer: () => {
        return get().hasRole('customer');
      },

      isWorker: () => {
        return get().hasRole('worker');
      },

      isDriver: () => {
        return get().hasRole('driver');
      },

      isAdmin: () => {
        return get().hasRole('admin');
      },

      isSuperAdmin: () => {
        return get().hasRole('super_admin');
      },
    }),
    {
      name: 'omw-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
