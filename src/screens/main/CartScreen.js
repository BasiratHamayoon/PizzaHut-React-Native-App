import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem';
import EmptyState from '../../components/EmptyState';

export default function CartScreen({ navigation }) {
  const { theme } = useTheme();
  const { cartItems, getSubtotal, getDeliveryFee, getTax, getTotal, clearCart } = useCart();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  if (cartItems.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState icon="cart-outline" title="Your Cart is Empty" subtitle="Looks like you haven't added any items yet" buttonTitle="Browse Menu" onButtonPress={() => navigation.navigate('HomeTab')} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Cart</Text>
        <TouchableOpacity onPress={clearCart}><Text style={[styles.clearText, { color: theme.error }]}>Clear All</Text></TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {cartItems.map((item) => <CartItem key={item.cartId} item={item} />)}

          <View style={[styles.promoRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Ionicons name="pricetag" size={20} color={theme.primary} />
            <Text style={[styles.promoText, { color: theme.textSecondary }]}>Add promo code</Text>
            <TouchableOpacity><Text style={[styles.applyText, { color: theme.primary }]}>Apply</Text></TouchableOpacity>
          </View>

          <View style={[styles.summaryContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.summaryTitle, { color: theme.text }]}>Order Summary</Text>
            <View style={styles.summaryRow}><Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Subtotal</Text><Text style={[styles.summaryValue, { color: theme.text }]}>${getSubtotal().toFixed(2)}</Text></View>
            <View style={styles.summaryRow}><Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Delivery Fee</Text><Text style={[styles.summaryValue, { color: getDeliveryFee() === 0 ? theme.success : theme.text }]}>{getDeliveryFee() === 0 ? 'FREE' : `$${getDeliveryFee().toFixed(2)}`}</Text></View>
            <View style={styles.summaryRow}><Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Tax</Text><Text style={[styles.summaryValue, { color: theme.text }]}>${getTax().toFixed(2)}</Text></View>
            <View style={[styles.totalRow, { borderColor: theme.border }]}><Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text><Text style={[styles.totalValue, { color: theme.primary }]}>${getTotal().toFixed(2)}</Text></View>
          </View>
          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View>
          <Text style={[styles.bottomLabel, { color: theme.textSecondary }]}>Total</Text>
          <Text style={[styles.bottomTotal, { color: theme.primary }]}>${getTotal().toFixed(2)}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Checkout')} activeOpacity={0.9} style={{ flex: 1, marginLeft: 16 }}>
          <LinearGradient colors={[theme.gradient1, theme.gradient2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.checkoutButton}>
            <Text style={styles.checkoutText}>Checkout</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  clearText: { fontSize: 14, fontWeight: '600' },
  scrollContent: { paddingHorizontal: 20 },
  promoRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16, gap: 10 },
  promoText: { flex: 1, fontSize: 14 },
  applyText: { fontSize: 14, fontWeight: 'bold' },
  summaryContainer: { padding: 20, borderRadius: 16, borderWidth: 1 },
  summaryTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: 'bold' },
  totalValue: { fontSize: 20, fontWeight: 'bold' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 30, borderTopWidth: 1 },
  bottomLabel: { fontSize: 12 },
  bottomTotal: { fontSize: 22, fontWeight: 'bold' },
  checkoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 14, gap: 8, elevation: 5 },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});