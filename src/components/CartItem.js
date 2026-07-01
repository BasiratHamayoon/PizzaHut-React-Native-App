import React, { useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { theme } = useTheme();
  const { updateQuantity, removeFromCart, getItemPrice } = useCart();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleRemove = () => {
    Animated.timing(scaleAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => removeFromCart(item.cartId));
  };

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border, transform: [{ scale: scaleAnim }] }]}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.size, { color: theme.textSecondary }]}>{item.selectedSize}{item.selectedToppings?.length > 0 ? ` + ${item.selectedToppings.length} toppings` : ''}</Text>
        <Text style={[styles.price, { color: theme.primary }]}>${getItemPrice(item).toFixed(2)}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.removeBtn} onPress={handleRemove}>
          <Ionicons name="trash-outline" size={18} color={theme.error} />
        </TouchableOpacity>
        <View style={styles.quantityRow}>
          <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: theme.inputBg, borderColor: theme.border }]} onPress={() => updateQuantity(item.cartId, item.quantity - 1)}>
            <Ionicons name="remove" size={16} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.qtyText, { color: theme.text }]}>{item.quantity}</Text>
          <TouchableOpacity style={[styles.qtyBtn, { backgroundColor: theme.primary }]} onPress={() => updateQuantity(item.cartId, item.quantity + 1)}>
            <Ionicons name="add" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  image: { width: 80, height: 80, borderRadius: 12, resizeMode: 'cover' },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: 'bold', marginBottom: 2 },
  size: { fontSize: 12, marginBottom: 4 },
  price: { fontSize: 16, fontWeight: 'bold' },
  actions: { alignItems: 'flex-end', justifyContent: 'space-between' },
  removeBtn: { padding: 4 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  qtyText: { fontSize: 14, fontWeight: 'bold' },
});