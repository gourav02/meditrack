import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
}

export const Button = ({ title, variant = 'primary', isLoading, style, disabled, ...props }: ButtonProps) => {
  const getBackgroundColor = () => {
    if (disabled) return COLORS.light.border;
    if (variant === 'primary') return COLORS.light.primary;
    if (variant === 'secondary') return COLORS.light.secondary;
    return 'transparent';
  };

  const getTextColor = () => {
    if (disabled) return COLORS.light.textSecondary;
    if (variant === 'outline') return COLORS.light.primary;
    return '#FFFFFF';
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor(), borderColor: variant === 'outline' ? COLORS.light.primary : 'transparent' },
        style,
      ]}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
