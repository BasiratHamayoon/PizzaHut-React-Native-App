import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ style }) {
  const { theme, isDark, toggleTheme } = useTheme();
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateAnim, { toValue: isDark ? 1 : 0, duration: 500, useNativeDriver: true }).start();
  }, [isDark]);

  const rotate = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }, style]} onPress={toggleTheme}>
      <Animated.View style={{ transform: [{ rotate }] }}>
        <Ionicons name={isDark ? 'moon' : 'sunny'} size={20} color={theme.secondary} />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, position: 'absolute', top: 50, right: 20, zIndex: 100, elevation: 5 },
});