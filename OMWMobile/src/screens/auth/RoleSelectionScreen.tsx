import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import {colors} from '@/theme/colors';

interface RoleOption {
  id: string;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  benefits: string[];
}

const roleOptions: RoleOption[] = [
  {
    id: 'customer',
    name: 'customer',
    title: 'Customer',
    description: 'Book home services and transportation',
    icon: 'person',
    color: colors.customer,
    benefits: [
      'Access to verified service providers',
      'Real-time tracking',
      'Secure payments',
      'Rating and reviews',
    ],
  },
  {
    id: 'worker',
    name: 'worker',
    title: 'Service Provider',
    description: 'Offer professional home services',
    icon: 'build',
    color: colors.worker,
    benefits: [
      'Flexible working hours',
      'Direct payments',
      'Growing customer base',
      'Professional tools',
    ],
  },
  {
    id: 'driver',
    name: 'driver',
    title: 'Driver',
    description: 'Provide transportation services',
    icon: 'directions-car',
    color: colors.driver,
    benefits: [
      'Choose your schedule',
      'Instant payments',
      'Route optimization',
      'Safety features',
    ],
  },
];

const RoleSelectionScreen: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const navigation = useNavigation();

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
  };

  const handleContinue = () => {
    if (!selectedRole) {
      Toast.show({
        type: 'warning',
        text1: 'Please select a role',
        text2: 'Choose how you want to use the app',
      });
      return;
    }

    // Navigate to registration with selected role
    navigation.navigate('Register' as never, {role: selectedRole});
  };

  const renderRoleCard = (role: RoleOption) => (
    <TouchableOpacity
      key={role.id}
      style={[
        styles.roleCard,
        selectedRole === role.id && styles.roleCardSelected,
        {borderColor: selectedRole === role.id ? role.color : colors.border},
      ]}
      onPress={() => handleRoleSelect(role.id)}
    >
      <View style={styles.roleHeader}>
        <View style={[styles.roleIcon, {backgroundColor: role.color}]}>
          <Icon name={role.icon} size={32} color={colors.textOnPrimary} />
        </View>
        <View style={styles.roleInfo}>
          <Text style={styles.roleTitle}>{role.title}</Text>
          <Text style={styles.roleDescription}>{role.description}</Text>
        </View>
        {selectedRole === role.id && (
          <View style={styles.selectedIndicator}>
            <Icon name="check-circle" size={24} color={role.color} />
          </View>
        )}
      </View>

      <View style={styles.benefitsList}>
        {role.benefits.map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <Icon name="check" size={16} color={colors.success} />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[...colors.gradientPrimary]}
        style={styles.header}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={colors.textOnPrimary} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Icon name="group" size={50} color={colors.textOnPrimary} />
          <Text style={styles.headerTitle}>Choose Your Role</Text>
          <Text style={styles.headerSubtitle}>How do you want to use OMW?</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.rolesContainer}>
          {roleOptions.map(renderRoleCard)}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedRole && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedRole}
        >
          <LinearGradient
            colors={selectedRole ? [...colors.gradientPrimary] : [colors.disabled, colors.disabled]}
            style={styles.continueButtonGradient}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            You can always change your role later in settings
          </Text>
        </View>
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
    paddingVertical: 40,
    paddingTop: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textOnPrimary,
    opacity: 0.9,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  rolesContainer: {
    paddingTop: 30,
  },
  roleCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roleCardSelected: {
    elevation: 4,
    shadowOpacity: 0.2,
  },
  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  roleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleInfo: {
    flex: 1,
    marginLeft: 16,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  selectedIndicator: {
    marginLeft: 8,
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  continueButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 30,
    marginHorizontal: 20,
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  continueButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: colors.textOnPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: colors.textTertiary,
    textAlign: 'center',
  },
});

export default RoleSelectionScreen;
