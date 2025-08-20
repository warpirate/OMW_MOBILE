import React, {createContext, useContext, useEffect, ReactNode} from 'react';
import {useAuthStore} from '@/store/authStore';
import type { AuthStore } from '@/store/authStore';
import {User} from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  register: (userData: any) => Promise<boolean>;
  updateProfile: (updates: Partial<User>) => Promise<boolean>;
  hasRole: (role: string) => boolean;
  getCurrentUserRole: () => string | null;
  isCustomer: () => boolean;
  isWorker: () => boolean;
  isDriver: () => boolean;
  isAdmin: () => boolean;
  isSuperAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const {
    user,
    isAuthenticated,
    isLoading,
    storeLogin,
    storeLogout,
    storeRegister,
    storeUpdateProfile,
    initialize,
    hasRole,
    getCurrentUserRole,
    isCustomer,
    isWorker,
    isDriver,
    isAdmin,
    isSuperAdmin,
  } = useAuthStore((state: AuthStore) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    storeLogin: state.login,
    storeLogout: state.logout,
    storeRegister: state.register,
    storeUpdateProfile: state.updateProfile,
    initialize: state.initialize,
    hasRole: state.hasRole,
    getCurrentUserRole: state.getCurrentUserRole,
    isCustomer: state.isCustomer,
    isWorker: state.isWorker,
    isDriver: state.isDriver,
    isAdmin: state.isAdmin,
    isSuperAdmin: state.isSuperAdmin,
  }));

  useEffect(() => {
    // Initialize auth state on app start
    initialize();
  }, [initialize]);

  const login = async (email: string, password: string): Promise<boolean> => {
    return await storeLogin({email, password});
  };

  const logout = async (): Promise<void> => {
    await storeLogout();
  };

  const register = async (userData: any): Promise<boolean> => {
    return await storeRegister(userData);
  };

  const updateProfile = async (updates: Partial<User>): Promise<boolean> => {
    return await storeUpdateProfile(updates);
  };

  const contextValue: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    register,
    updateProfile,
    hasRole,
    getCurrentUserRole,
    isCustomer,
    isWorker,
    isDriver,
    isAdmin,
    isSuperAdmin,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
