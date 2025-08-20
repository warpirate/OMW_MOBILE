export const colors = {
  // Primary Colors - OMW Brand Colors
  primary: '#2E7D32', // Green for service-focused brand
  primaryLight: '#66BB6A',
  primaryDark: '#1B5E20',
  
  // Secondary Colors
  secondary: '#FF6F00', // Orange for transportation/delivery accent
  secondaryLight: '#FFB74D',
  secondaryDark: '#E65100',
  
  // Neutral Colors
  background: '#FFFFFF',
  surface: '#F8F9FA',
  surfaceVariant: '#E8F5E8',
  
  // Text Colors
  text: '#212121',
  textSecondary: '#666666',
  textTertiary: '#9E9E9E',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',
  
  // Status Colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Service Status Colors
  pending: '#FFC107',
  confirmed: '#2196F3',
  inProgress: '#FF9800',
  completed: '#4CAF50',
  cancelled: '#F44336',
  
  // UI Elements
  border: '#E0E0E0',
  divider: '#EEEEEE',
  disabled: '#BDBDBD',
  shadow: '#000000',
  
  // Role-based Colors
  customer: '#1976D2',
  worker: '#388E3C',
  driver: '#F57C00',
  admin: '#7B1FA2',
  superAdmin: '#D32F2F',
  
  // Transparency variations
  overlay: 'rgba(0, 0, 0, 0.5)',
  cardShadow: 'rgba(0, 0, 0, 0.1)',
  ripple: 'rgba(46, 125, 50, 0.12)',
  
  // Gradient Colors
  gradientPrimary: ['#2E7D32', '#66BB6A'],
  gradientSecondary: ['#FF6F00', '#FFB74D'],
  gradientNeutral: ['#F8F9FA', '#E8F5E8'],
} as const;

export type ColorKeys = keyof typeof colors;
