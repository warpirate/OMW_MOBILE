import axios from 'axios';
import {ApiResponse, LoginForm, RegisterForm, User} from '@/types';
import {apiClient} from './apiClient';

class AuthService {
  async login(credentials: LoginForm): Promise<ApiResponse<{
    user: User;
    token: string;
    refreshToken: string;
  }>> {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      console.error('Login service error:', error);
      throw error;
    }
  }

  async register(userData: RegisterForm): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Registration service error:', error);
      throw error;
    }
  }

  async logout(): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/logout');
      return response.data;
    } catch (error) {
      console.error('Logout service error:', error);
      throw error;
    }
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<{
    token: string;
    refreshToken: string;
  }>> {
    try {
      const response = await apiClient.post('/auth/refresh', {
        refreshToken,
      });
      return response.data;
    } catch (error) {
      console.error('Token refresh service error:', error);
      throw error;
    }
  }

  async getProfile(): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.get('/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Get profile service error:', error);
      throw error;
    }
  }

  async updateProfile(userId: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      const response = await apiClient.put(`/auth/profile/${userId}`, updates);
      return response.data;
    } catch (error) {
      console.error('Update profile service error:', error);
      throw error;
    }
  }

  async forgotPassword(email: string): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/forgot-password', {email});
      return response.data;
    } catch (error) {
      console.error('Forgot password service error:', error);
      throw error;
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/reset-password', {
        token,
        newPassword,
      });
      return response.data;
    } catch (error) {
      console.error('Reset password service error:', error);
      throw error;
    }
  }

  async verifyOTP(phone: string, otp: string): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/verify-otp', {
        phone,
        otp,
      });
      return response.data;
    } catch (error) {
      console.error('OTP verification service error:', error);
      throw error;
    }
  }

  async sendOTP(phone: string): Promise<ApiResponse> {
    try {
      const response = await apiClient.post('/auth/send-otp', {phone});
      return response.data;
    } catch (error) {
      console.error('Send OTP service error:', error);
      throw error;
    }
  }
}

export const authService = new AuthService();
