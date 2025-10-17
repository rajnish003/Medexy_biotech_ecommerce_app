import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import React from 'react'

interface ButtonProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: object;
}

const Button: React.FC<ButtonProps> = ({ 
  title, 
  onPress, 
  disabled = false,
  style
}) => {
  return (
    <TouchableOpacity 
      style={[styles.button, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 300,
  },
  disabled: {
    backgroundColor: '#A9A9A9',
    opacity: 0.6,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  }
});

export default Button