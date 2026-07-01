import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import CustomButton from '../../components/CustomButton';

export default function CheckoutScreen({ navigation }) {
  const { theme } = useTheme();
  const { getSubtotal, getDeliveryFee, getTax, getTotal, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [loading, setLoading] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const payments = [
    { id: 'card', name: 'Credit Card', icon: 'card', detail: '**** 4242' },
    { id: 'cash', name: 'Cash on Delivery', icon: 'cash', detail: 'Pay when delivered' },
    { id: 'wallet', name: 'Digital Wallet', icon: 'wallet', detail: 'Apple Pay / Google Pay' },
  ];

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      clearCart();
      navigation.replace('OrderSuccess');
    }, 2500);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color={theme.text} /></TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.sectionHeader}><Ionicons name="location" size={20} color={theme.primary} /><Text style={[styles.sectionTitle, { color: theme.text }]}>Delivery Address</Text></View>
            <Text style={[styles.addressText, { color: theme.text }]}>123 Main Street, Apt 4B</Text>
            <Text style={[styles.addressDetail, { color: theme.textSecondary }]}>New York, NY 10001</Text>
            <TouchableOpacity><Text style={[styles.changeText, { color: theme.primary }]}>Change Address</Text></TouchableOpacity>
          </View>

          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.sectionHeader}><Ionicons name="time" size={20} color={theme.primary} /><Text style={[styles.sectionTitle, { color: theme.text }]}>Delivery Time</Text></View>
            <View style={styles.timeRow}>
              <TouchableOpacity style={[styles.timeOption, { backgroundColor: theme.primary, borderColor: theme.primary }]}><Text style={styles.timeActive}>ASAP (25-35 min)</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.timeOption, { borderColor: theme.border }]}><Text style={[styles.timeInactive, { color: theme.textSecondary }]}>Schedule</Text></TouchableOpacity>
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.sectionHeader}><Ionicons name="card" size={20} color={theme.primary} /><Text style={[styles.sectionTitle, { color: theme.text }]}>Payment Method</Text></View>
            {payments.map((p) => (
              <TouchableOpacity key={p.id} style={[styles.paymentOption, { borderColor: selectedPayment === p.id ? theme.primary : theme.border }]} onPress={() => setSelectedPayment(p.id)}>
                <Ionicons name={p.icon} size={24} color={selectedPayment === p.id ? theme.primary : theme.textSecondary} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={[styles.paymentName, { color: theme.text }]}>{p.name}</Text>
                  <Text style={[styles.paymentDetail, { color: theme.textSecondary }]}>{p.detail}</Text>
                </View>
                <Ionicons name={selectedPayment === p.id ? 'radio-button-on' : 'radio-button-off'} size={22} color={selectedPayment === p.id ? theme.primary : theme.border} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text, marginBottom: 12 }]}>Order Summary</Text>
            <View style={styles.summaryRow}><Text style={[styles.label, { color: theme.textSecondary }]}>Subtotal</Text><Text style={[styles.value, { color: theme.text }]}>${getSubtotal().toFixed(2)}</Text></View>
            <View style={styles.summaryRow}><Text style={[styles.label, { color: theme.textSecondary }]}>Delivery</Text><Text style={[styles.value, { color: getDeliveryFee() === 0 ? theme.success : theme.text }]}>{getDeliveryFee() === 0 ? 'FREE' : `$${getDeliveryFee().toFixed(2)}`}</Text></View>
            <View style={styles.summaryRow}><Text style={[styles.label, { color: theme.textSecondary }]}>Tax</Text><Text style={[styles.value, { color: theme.text }]}>${getTax().toFixed(2)}</Text></View>
            <View style={[styles.totalRow, { borderColor: theme.border }]}><Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text><Text style={[styles.totalValue, { color: theme.primary }]}>${getTotal().toFixed(2)}</Text></View>
          </View>
          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <CustomButton title={`Place Order • $${getTotal().toFixed(2)}`} onPress={handlePlaceOrder} loading={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20 },
  section: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold' },
  addressText: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
  addressDetail: { fontSize: 13, marginBottom: 8 },
  changeText: { fontSize: 14, fontWeight: '600' },
  timeRow: { flexDirection: 'row', gap: 10 },
  timeOption: { flex: 1, paddingVertical: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  timeActive: { color: '#fff', fontWeight: '600', fontSize: 13 },
  timeInactive: { fontWeight: '600', fontSize: 13 },
  paymentOption: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1.5, marginBottom: 10 },
  paymentName: { fontSize: 14, fontWeight: '600' },
  paymentDetail: { fontSize: 12, marginTop: 2 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { fontSize: 14 },
  value: { fontSize: 14, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 30, borderTopWidth: 1 },
});