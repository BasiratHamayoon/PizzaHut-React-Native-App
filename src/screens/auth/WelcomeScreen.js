import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../../components/CustomButton';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const logoScale = useRef(new Animated.Value(0)).current;
  const pizzaRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(logoScale, { toValue: 1, friction: 4, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
    ]).start();
    Animated.loop(Animated.timing(pizzaRotate, { toValue: 1, duration: 10000, useNativeDriver: true })).start();
  }, []);

  const spin = pizzaRotate.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ThemeToggle />
      <View style={styles.topSection}>
        <Animated.View style={[styles.logoContainer, { transform: [{ scale: logoScale }] }]}>
          <LinearGradient colors={[theme.gradient1, theme.gradient3]} style={styles.logoGradient}>
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
              <Ionicons name="pizza" size={60} color="#fff" />
            </Animated.View>
          </LinearGradient>
        </Animated.View>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={[styles.title, { color: theme.text }]}>Pizza Hut</Text>
          <Text style={[styles.subtitle, { color: theme.primary }]}>Making it great since 1958</Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>Fresh ingredients, authentic recipes, delivered hot to your door</Text>
        </Animated.View>
      </View>
      <Animated.View style={[styles.bottomSection, { opacity: fadeAnim }]}>
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, { backgroundColor: theme.primary }]} />
          <View style={[styles.dot, { backgroundColor: theme.border }]} />
          <View style={[styles.dot, { backgroundColor: theme.border }]} />
        </View>
        <View style={styles.buttonContainer}>
          <CustomButton title="Get Started" onPress={() => navigation.navigate('Signup')} />
          <View style={{ height: 12 }} />
          <CustomButton title="I Already Have an Account" variant="outline" onPress={() => navigation.navigate('Login')} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topSection: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  logoContainer: { marginBottom: 30, elevation: 10, shadowColor: '#E31837', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 15 },
  logoGradient: { width: 120, height: 120, borderRadius: 35, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 38, fontWeight: 'bold', textAlign: 'center', letterSpacing: 1 },
  subtitle: { fontSize: 16, fontWeight: '600', textAlign: 'center', marginTop: 6, letterSpacing: 0.5 },
  description: { fontSize: 14, textAlign: 'center', marginTop: 12, lineHeight: 22, paddingHorizontal: 10 },
  bottomSection: { paddingHorizontal: 24, paddingBottom: 40 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30, gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  buttonContainer: { width: '100%' },
});