import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {BaseToast, ErrorToast, ToastConfig} from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '@/theme/colors';

const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: colors.success,
        backgroundColor: colors.surface,
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: colors.textSecondary,
      }}
      renderLeadingIcon={() => (
        <View style={{justifyContent: 'center', paddingLeft: 15}}>
          <Icon name="check-circle" size={24} color={colors.success} />
        </View>
      )}
    />
  ),

  error: (props) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: colors.error,
        backgroundColor: colors.surface,
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: colors.textSecondary,
      }}
      renderLeadingIcon={() => (
        <View style={{justifyContent: 'center', paddingLeft: 15}}>
          <Icon name="error" size={24} color={colors.error} />
        </View>
      )}
    />
  ),

  info: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: colors.info,
        backgroundColor: colors.surface,
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: colors.textSecondary,
      }}
      renderLeadingIcon={() => (
        <View style={{justifyContent: 'center', paddingLeft: 15}}>
          <Icon name="info" size={24} color={colors.info} />
        </View>
      )}
    />
  ),

  warning: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: colors.warning,
        backgroundColor: colors.surface,
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
      }}
      text1Style={{
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
      }}
      text2Style={{
        fontSize: 14,
        color: colors.textSecondary,
      }}
      renderLeadingIcon={() => (
        <View style={{justifyContent: 'center', paddingLeft: 15}}>
          <Icon name="warning" size={24} color={colors.warning} />
        </View>
      )}
    />
  ),

  // Custom booking notification toast
  bookingUpdate: (props) => (
    <View
      style={{
        height: 80,
        width: '90%',
        backgroundColor: colors.primary,
        borderRadius: 12,
        marginHorizontal: 20,
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: colors.shadow,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
      }}
    >
      <Icon name="assignment" size={28} color={colors.textOnPrimary} />
      <View style={{flex: 1, marginLeft: 12}}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: colors.textOnPrimary,
          }}
          numberOfLines={1}
        >
          {props.text1}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: colors.textOnPrimary,
            opacity: 0.9,
            marginTop: 2,
          }}
          numberOfLines={1}
        >
          {props.text2}
        </Text>
      </View>
      <TouchableOpacity
        onPress={props.onPress}
        style={{
          backgroundColor: 'rgba(255,255,255,0.2)',
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 6,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: '600',
            color: colors.textOnPrimary,
          }}
        >
          View
        </Text>
      </TouchableOpacity>
    </View>
  ),
};

export {toastConfig};
