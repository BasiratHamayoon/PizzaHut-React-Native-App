import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import CustomButton from '../../components/CustomButton';

export default function OrderSuccessScreen({ navigation }) {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
    Animated.loop(Animated.timing(confettiAnim, { toValue: 1, duration: 2000, useNativeDriver: true })).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
        <LinearGradient colors={[theme.success, '#66BB6A']} style={styles.iconGradient}>
          <Ionicons name="checkmark" size={60} color="#fff" />
        </LinearGradient>
      </Animated.View>
      <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
        <Text style={[styles.title, { color: theme.text }]}>Order Placed! 🎉</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Your delicious pizza is being prepared and will be delivered to you shortly!</Text>
        <Text style={[styles.orderId, { color: theme.primary }]}>Order #PH{Math.floor(Math.random() * 9000 + 1000)}</Text>
        <View style={[styles.timeCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="time" size={24} color={theme.primary} />
          <View>
            <Text style={[styles.timeLabel, { color: theme.textSecondary }]}>Estimated Delivery</Text>
            <Text style={[styles.timeValue, { color: theme.text }]}>25 - 35 minutes</Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <CustomButton title="Track My Order" onPress={() => navigation.replace('OrderTracking')} />
          <View style={{ height: 12 }} />
          <CustomButton title="Back to Home" variant="outline" onPress={() => navigation.popToTop()} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  iconContainer: { marginBottom: 30, elevation: 10 },
  iconGradient: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center' },
  textContainer: { alignItems: 'center', width: '100%' },
  title: { fontSize: 30, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 16 },
  orderId: { fontSize: 16, fontWeight: 'bold', marginBottom: 24 },
  timeCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, borderWidth: 1, gap: 12, width: '100%', marginBottom: 30 },
  timeLabel: { fontSize: 13 },
  timeValue: { fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  buttonContainer: { width: '100%' },
});