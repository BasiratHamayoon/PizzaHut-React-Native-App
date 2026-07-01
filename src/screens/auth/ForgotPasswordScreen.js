import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';

export default function ForgotPasswordScreen({ navigation }) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const checkScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleReset = () => {
    if (!email) { Alert.alert('Error', 'Please enter your email'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      Animated.spring(checkScale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    }, 2000);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} showsVerticalScrollIndicator={false}>
      <ThemeToggle />
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {!sent ? (
          <>
            <View style={styles.headerContainer}>
              <View style={[styles.iconCircle, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Ionicons name="lock-open-outline" size={40} color={theme.primary} />
              </View>
              <Text style={[styles.title, { color: theme.text }]}>Forgot Password?</Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Enter your email and we'll send you a reset link</Text>
            </View>
            <CustomInput icon="mail-outline" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <View style={{ height: 6 }} />
            <CustomButton title="Send Reset Link" onPress={handleReset} loading={loading} />
            <TouchableOpacity style={styles.backToLogin} onPress={() => navigation.navigate('Login')}>
              <Ionicons name="arrow-back" size={16} color={theme.primary} />
              <Text style={[styles.backToLoginText, { color: theme.primary }]}> Back to Login</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.successContainer}>
            <Animated.View style={[styles.successCircle, { transform: [{ scale: checkScale }] }]}>
              <LinearGradient colors={[theme.success, '#66BB6A']} style={styles.successGradient}>
                <Ionicons name="checkmark" size={50} color="#fff" />
              </LinearGradient>
            </Animated.View>
            <Text style={[styles.successTitle, { color: theme.text }]}>Email Sent!</Text>
            <Text style={[styles.successSubtitle, { color: theme.textSecondary }]}>We've sent a password reset link to {email}</Text>
            <View style={styles.successButtons}>
              <CustomButton title="Back to Login" onPress={() => navigation.navigate('Login')} />
            </View>
          </View>
        )}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backButton: { position: 'absolute', top: 50, left: 20, zIndex: 100, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: 24, paddingTop: 120, paddingBottom: 40 },
  headerContainer: { alignItems: 'center', marginBottom: 36 },
  iconCircle: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 15, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  backToLogin: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  backToLoginText: { fontSize: 15, fontWeight: '600' },
  successContainer: { alignItems: 'center', paddingTop: 40 },
  successCircle: { marginBottom: 24, elevation: 8 },
  successGradient: { width: 100, height: 100, borderRadius: 50, alignItems: 'center', justifyContent: 'center' },
  successTitle: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  successSubtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 30 },
  successButtons: { width: '100%' },
});