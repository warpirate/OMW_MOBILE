// Core Types for OMW Mobile Application

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  profilePicture?: string;
  roles: UserRole[];
  isActive: boolean;
  hasCompletedOnboarding?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserRole {
  id: string;
  name: 'customer' | 'worker' | 'driver' | 'admin' | 'super_admin';
  permissions: string[];
}

export interface Customer extends User {
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  bookingHistory: Booking[];
}

export interface Worker extends User {
  specializations: string[];
  rating: number;
  completedJobs: number;
  isAvailable: boolean;
  location: Location;
  services: Service[];
}

export interface Driver extends User {
  vehicle: Vehicle;
  licenseNumber: string;
  rating: number;
  completedRides: number;
  isAvailable: boolean;
  currentLocation: Location;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: Location;
  isDefault: boolean;
}

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  basePrice: number;
  duration: number; // in minutes
  isActive: boolean;
  image?: string;
  rating?: number;
  reviews?: number;
  tags?: string[];
  isAvailable?: boolean;
}

export interface Booking {
  id: string;
  customerId: string;
  workerId?: string;
  driverId?: string;
  serviceId: string;
  status: BookingStatus;
  scheduledDate: string;
  actualStartTime?: string;
  actualEndTime?: string;
  location: Address;
  notes?: string;
  rating?: number;
  review?: string;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled' 
  | 'failed';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plateNumber: string;
  color: string;
  type: 'car' | 'bike' | 'auto' | 'bus';
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  details: any;
  isDefault: boolean;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export type NotificationType = 
  | 'booking_confirmed'
  | 'booking_cancelled'
  | 'worker_assigned'
  | 'service_started'
  | 'service_completed'
  | 'payment_received'
  | 'general';

export interface ChatMessage {
  id: string;
  bookingId: string;
  senderId: string;
  senderType: 'customer' | 'worker' | 'driver';
  message: string;
  messageType: 'text' | 'image' | 'location';
  timestamp: string;
  isRead: boolean;
}

export interface SocketEvents {
  'booking-update': Booking;
  'location-update': {
    userId: string;
    userType: string;
    location: Location;
  };
  'chat-message': ChatMessage;
  'worker-assigned': {
    bookingId: string;
    worker: Worker;
  };
  'booking-status-changed': {
    bookingId: string;
    status: BookingStatus;
  };
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Onboarding: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  OTPVerification: { phone: string };
  RoleSelection: undefined;
};

export type CustomerStackParamList = {
  Home: undefined;
  Services: undefined;
  ServiceDetails: { serviceId: string };
  Booking: { serviceId: string };
  BookingConfirmation: { bookingId: string };
  BookingDetails: { bookingId: string };
  BookingTracking: { bookingId: string };
  Profile: undefined;
  Settings: undefined;
  Chat: { bookingId: string };
  PaymentMethods: undefined;
  Addresses: undefined;
  NotificationHistory: undefined;
};

export type WorkerStackParamList = {
  Dashboard: undefined;
  Bookings: undefined;
  BookingDetails: { bookingId: string };
  Profile: undefined;
  Earnings: undefined;
  Settings: undefined;
  Chat: { bookingId: string };
  ServiceManagement: undefined;
};

export type DriverStackParamList = {
  Dashboard: undefined;
  RideRequests: undefined;
  RideDetails: { rideId: string };
  RideTracking: { rideId: string };
  Profile: undefined;
  Earnings: undefined;
  Vehicle: undefined;
  Settings: undefined;
  Chat: { rideId: string };
};

export type AdminStackParamList = {
  Dashboard: undefined;
  Users: undefined;
  Bookings: undefined;
  Services: undefined;
  Reports: undefined;
  Settings: undefined;
};

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  errors?: any[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: string;
}

export interface BookingForm {
  serviceId: string;
  addressId: string;
  scheduledDate: string;
  notes?: string;
}

// Store Types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
  refreshToken: string | null;
}

export interface BookingState {
  bookings: Booking[];
  activeBooking: Booking | null;
  isLoading: boolean;
}

export interface LocationState {
  currentLocation: Location | null;
  isLocationEnabled: boolean;
  isLoading: boolean;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
}
