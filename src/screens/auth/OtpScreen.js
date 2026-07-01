import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Alert, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import CustomButton from '../../components/CustomButton';
import ThemeToggle from '../../components/ThemeToggle';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function OtpScreen({ navigation, route }) {
  const { theme } = useTheme();
  const { login } = useAuth();
  const email = route?.params?.email || 'your email';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const inputs = useRef([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (timer > 0) { const interval = setInterval(() => setTimer((p) => p - 1), 1000); return () => clearInterval(interval); }
  }, [timer]);

  const handleOtpChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputs.current[index + 1].focus();
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) inputs.current[index - 1].focus();
  };

  const shakeBoxes = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length !== 6) { shakeBoxes(); Alert.alert('Error', 'Please enter the complete code'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login({ name: 'John Doe', email, phone: route?.params?.phone || '' });
    }, 2000);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ThemeToggle />
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={theme.text} />
      </TouchableOpacity>
      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.headerContainer}>
          <LinearGradient colors={[theme.gradient1, theme.gradient3]} style={styles.iconGradient}>
            <Ionicons name="shield-checkmark" size={40} color="#fff" />
          </LinearGradient>
          <Text style={[styles.title, { color: theme.text }]}>Verify Your Email</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>We've sent a 6-digit code to{'\n'}{email}</Text>
        </View>
        <Animated.View style={[styles.otpContainer, { transform: [{ translateX: shakeAnim }] }]}>
          {otp.map((digit, index) => (
            <TextInput key={index} ref={(ref) => (inputs.current[index] = ref)} style={[styles.otpBox, { backgroundColor: theme.inputBg, borderColor: digit ? theme.primary : theme.border, color: theme.text }]} value={digit} onChangeText={(v) => handleOtpChange(v, index)} onKeyPress={(e) => handleKeyPress(e, index)} keyboardType="number-pad" maxLength={1} textAlign="center" />
          ))}
        </Animated.View>
        <CustomButton title="Verify Code" onPress={handleVerify} loading={loading} />
        <View style={styles.timerContainer}>
          <Text style={[styles.timerText, { color: theme.textSecondary }]}>{timer > 0 ? `Resend code in ${timer}s` : "Didn't receive the code?"}</Text>
          <TouchableOpacity onPress={() => timer === 0 && setTimer(60)} disabled={timer > 0}>
            <Text style={[styles.resendText, { color: timer > 0 ? theme.textSecondary : theme.primary, opacity: timer > 0 ? 0.5 : 1 }]}>Resend Code</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backButton: { position: 'absolute', top: 50, left: 20, zIndex: 100, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: 24, paddingTop: 120 },
  headerContainer: { alignItems: 'center', marginBottom: 36 },
  iconGradient: { width: 80, height: 80, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginBottom: 20, elevation: 8 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 15, textAlign: 'center', marginTop: 10, lineHeight: 22 },
  otpContainer: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 30 },
  otpBox: { width: 50, height: 56, borderRadius: 14, borderWidth: 2, fontSize: 22, fontWeight: 'bold' },
  timerContainer: { alignItems: 'center', marginTop: 24, gap: 8 },
  timerText: { fontSize: 14 },
  resendText: { fontSize: 15, fontWeight: 'bold' },
});