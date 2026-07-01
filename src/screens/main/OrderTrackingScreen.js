import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import CustomButton from '../../components/CustomButton';

export default function OrderTrackingScreen({ navigation }) {
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    Animated.loop(Animated.sequence([
      Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
    ])).start();
  }, []);

  const steps = [
    { id: 1, title: 'Order Confirmed', subtitle: 'Your order has been received', icon: 'checkmark-circle', done: true },
    { id: 2, title: 'Preparing', subtitle: 'Chef is making your pizza', icon: 'restaurant', done: true },
    { id: 3, title: 'On the Way', subtitle: 'Rider is heading to you', icon: 'bicycle', done: false, active: true },
    { id: 4, title: 'Delivered', subtitle: 'Enjoy your meal!', icon: 'home', done: false },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color={theme.text} /></TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Track Order</Text>
        <View style={{ width: 24 }} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={[styles.etaCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <LinearGradient colors={[theme.gradient1, theme.gradient3]} style={styles.etaIcon}>
              <Ionicons name="bicycle" size={30} color="#fff" />
            </LinearGradient>
          </Animated.View>
          <Text style={[styles.etaLabel, { color: theme.textSecondary }]}>Estimated Arrival</Text>
          <Text style={[styles.etaTime, { color: theme.text }]}>15 - 20 min</Text>
        </View>

        <View style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <View key={step.id} style={styles.stepRow}>
              <View style={styles.stepIndicator}>
                <View style={[styles.stepCircle, { backgroundColor: step.done ? theme.success : step.active ? theme.primary : theme.border }]}>
                  <Ionicons name={step.done ? 'checkmark' : step.icon} size={16} color={step.done || step.active ? '#fff' : theme.textSecondary} />
                </View>
                {index < steps.length - 1 && <View style={[styles.stepLine, { backgroundColor: step.done ? theme.success : theme.border }]} />}
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, { color: step.done || step.active ? theme.text : theme.textSecondary }]}>{step.title}</Text>
                <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>{step.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.driverCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={[styles.driverAvatar, { backgroundColor: theme.primary }]}><Ionicons name="person" size={24} color="#fff" /></View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.driverName, { color: theme.text }]}>Ahmed Khan</Text>
            <Text style={[styles.driverRole, { color: theme.textSecondary }]}>Delivery Partner</Text>
          </View>
          <TouchableOpacity style={[styles.callBtn, { backgroundColor: theme.success }]}><Ionicons name="call" size={20} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={[styles.chatBtn, { backgroundColor: theme.primary }]}><Ionicons name="chatbubble" size={20} color="#fff" /></TouchableOpacity>
        </View>

        <CustomButton title="Back to Home" onPress={() => navigation.popToTop()} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  content: { flex: 1, paddingHorizontal: 20 },
  etaCard: { alignItems: 'center', padding: 24, borderRadius: 18, borderWidth: 1, marginBottom: 24 },
  etaIcon: { width: 60, height: 60, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  etaLabel: { fontSize: 13, marginBottom: 4 },
  etaTime: { fontSize: 28, fontWeight: 'bold' },
  stepsContainer: { marginBottom: 24 },
  stepRow: { flexDirection: 'row', minHeight: 70 },
  stepIndicator: { alignItems: 'center', width: 40 },
  stepCircle: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  stepLine: { width: 2, flex: 1, marginVertical: 4 },
  stepContent: { flex: 1, marginLeft: 12, paddingBottom: 20 },
  stepTitle: { fontSize: 15, fontWeight: '600' },
  stepSubtitle: { fontSize: 13, marginTop: 2 },
  driverCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 24, gap: 10 },
  driverAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  driverName: { fontSize: 15, fontWeight: 'bold' },
  driverRole: { fontSize: 12, marginTop: 2 },
  callBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  chatBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});