import React, {useState, forwardRef, useImperativeHandle, useRef} from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '@/theme/colors';

interface CustomInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  icon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  required?: boolean;
  showCharacterCount?: boolean;
}

export interface CustomInputRef {
  focus: () => void;
  blur: () => void;
  clear: () => void;
}

const CustomInput = forwardRef<CustomInputRef, CustomInputProps>(({
  label,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  required,
  showCharacterCount,
  maxLength,
  value,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    clear: () => inputRef.current?.clear(),
  }));

  const getContainerStyle = (): ViewStyle => ({
    ...styles.container,
    ...containerStyle,
  });

  const getInputWrapperStyle = (): ViewStyle => ({
    ...styles.inputWrapper,
    borderColor: error 
      ? colors.error 
      : isFocused 
        ? colors.primary 
        : colors.border,
    backgroundColor: props.editable === false 
      ? colors.disabled 
      : colors.surface,
  });

  const getInputStyle = (): TextStyle => ({
    ...styles.input,
    color: props.editable === false ? colors.textTertiary : colors.text,
    ...inputStyle,
  });

  const getLabelStyle = (): TextStyle => ({
    ...styles.label,
    color: error 
      ? colors.error 
      : isFocused 
        ? colors.primary 
        : colors.textSecondary,
    ...labelStyle,
  });

  const renderLabel = () => {
    if (!label) return null;
    
    return (
      <View style={styles.labelContainer}>
        <Text style={getLabelStyle()}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      </View>
    );
  };

  const renderLeftIcon = () => {
    if (!icon) return null;

    return (
      <View style={styles.leftIconContainer}>
        <Icon 
          name={icon} 
          size={20} 
          color={error ? colors.error : colors.textTertiary} 
        />
      </View>
    );
  };

  const renderRightIcon = () => {
    if (!rightIcon) return null;

    const IconComponent = onRightIconPress ? TouchableOpacity : View;

    return (
      <IconComponent 
        style={styles.rightIconContainer}
        onPress={onRightIconPress}
        activeOpacity={onRightIconPress ? 0.7 : 1}
      >
        <Icon 
          name={rightIcon} 
          size={20} 
          color={error ? colors.error : colors.textTertiary} 
        />
      </IconComponent>
    );
  };

  const renderError = () => {
    if (!error) return null;

    return (
      <View style={styles.errorContainer}>
        <Icon name="error" size={16} color={colors.error} />
        <Text style={[styles.error, errorStyle]}>{error}</Text>
      </View>
    );
  };

  const renderCharacterCount = () => {
    if (!showCharacterCount || !maxLength) return null;

    const count = value ? value.length : 0;
    const isOverLimit = count > maxLength;

    return (
      <Text style={[
        styles.characterCount,
        isOverLimit && styles.characterCountError,
      ]}>
        {count}/{maxLength}
      </Text>
    );
  };

  const renderFooter = () => {
    const hasError = !!error;
    const hasCharacterCount = showCharacterCount && maxLength;
    
    if (!hasError && !hasCharacterCount) return null;

    return (
      <View style={styles.footer}>
        <View style={styles.errorSection}>
          {renderError()}
        </View>
        <View style={styles.countSection}>
          {renderCharacterCount()}
        </View>
      </View>
    );
  };

  return (
    <View style={getContainerStyle()}>
      {renderLabel()}
      
      <View style={getInputWrapperStyle()}>
        {renderLeftIcon()}
        
        <TextInput
          ref={inputRef}
          style={getInputStyle()}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.primary}
          value={value}
          maxLength={maxLength}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        
        {renderRightIcon()}
      </View>
      
      {renderFooter()}
    </View>
  );
});

CustomInput.displayName = 'CustomInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  required: {
    color: colors.error,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 48,
    backgroundColor: colors.surface,
  },
  leftIconContainer: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: colors.text,
  },
  rightIconContainer: {
    marginLeft: 12,
    padding: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  errorSection: {
    flex: 1,
  },
  countSection: {
    alignItems: 'flex-end',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  error: {
    fontSize: 12,
    color: colors.error,
    marginLeft: 6,
    flex: 1,
  },
  characterCount: {
    fontSize: 12,
    color: colors.textTertiary,
  },
  characterCountError: {
    color: colors.error,
  },
});

export default CustomInput;
