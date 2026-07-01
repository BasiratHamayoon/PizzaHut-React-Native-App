import React, { useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');
const DEAL_WIDTH = width * 0.75;

export default function DealCard({ item, onPress }) {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={0.9}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} />
          <View style={styles.discountBadge}><LinearGradient colors={['#FF2D4F', '#E31837']} style={styles.discountGradient}><Text style={styles.discountText}>{item.discount}</Text></LinearGradient></View>
          {item.isHot && <View style={styles.hotBadge}><Ionicons name="flame" size={14} color="#FF6B35" /><Text style={styles.hotText}>HOT DEAL</Text></View>}
        </View>
        <View style={styles.infoContainer}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>{item.name}</Text>
          <Text style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>{item.description}</Text>
          <View style={styles.priceRow}>
            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: theme.primary }]}>${item.price}</Text>
              <Text style={[styles.oldPrice, { color: theme.textSecondary }]}>${item.oldPrice}</Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}><LinearGradient colors={[theme.gradient1, theme.gradient2]} style={styles.orderButton}><Text style={styles.orderText}>Order Now</Text></LinearGradient></TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { width: DEAL_WIDTH },
  card: { borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 150, resizeMode: 'cover' },
  discountBadge: { position: 'absolute', top: 10, right: 10 },
  discountGradient: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  discountText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  hotBadge: { position: 'absolute', bottom: 10, left: 10, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 4 },
  hotText: { color: '#FF6B35', fontSize: 11, fontWeight: 'bold' },
  infoContainer: { padding: 14 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  description: { fontSize: 13, lineHeight: 18, marginBottom: 10 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  price: { fontSize: 18, fontWeight: 'bold' },
  oldPrice: { fontSize: 14, textDecorationLine: 'line-through' },
  orderButton: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10 },
  orderText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
});