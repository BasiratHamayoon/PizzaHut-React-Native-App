import React, { useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 50) / 2;

export default function PizzaCard({ item, onPress, onAddToCart }) {
  const { theme } = useTheme();
  const { toggleFavorite, isFavorite } = useFavorites();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  const handlePressOut = () => Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();

  const handleFavorite = () => {
    toggleFavorite(item);
    Animated.sequence([
      Animated.timing(heartScale, { toValue: 1.4, duration: 150, useNativeDriver: true }),
      Animated.spring(heartScale, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={0.9}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} />
          {item.isNew && <View style={styles.badge}><LinearGradient colors={['#FF6B35', '#FF2D4F']} style={styles.badgeGradient}><Text style={styles.badgeText}>NEW</Text></LinearGradient></View>}
          {item.isPopular && <View style={styles.badge}><LinearGradient colors={['#FFB800', '#FF8C00']} style={styles.badgeGradient}><Ionicons name="flame" size={10} color="#fff" /><Text style={styles.badgeText}>HOT</Text></LinearGradient></View>}
          <TouchableOpacity style={[styles.heartButton, { backgroundColor: theme.card }]} onPress={handleFavorite}>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <Ionicons name={isFavorite(item.id) ? 'heart' : 'heart-outline'} size={18} color={theme.primary} />
            </Animated.View>
          </TouchableOpacity>
        </View>
        <View style={styles.infoContainer}>
          <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>{item.name}</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={12} color="#FFB800" />
            <Text style={[styles.rating, { color: theme.text }]}>{item.rating}</Text>
            <Text style={[styles.reviews, { color: theme.textSecondary }]}>({item.reviews})</Text>
          </View>
          <View style={styles.priceRow}>
            <View>
              <Text style={[styles.price, { color: theme.primary }]}>${item.price}</Text>
              {item.oldPrice && <Text style={[styles.oldPrice, { color: theme.textSecondary }]}>${item.oldPrice}</Text>}
            </View>
            <TouchableOpacity onPress={onAddToCart} activeOpacity={0.7}>
              <LinearGradient colors={[theme.gradient1, theme.gradient2]} style={styles.addButton}>
                <Ionicons name="add" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { width: CARD_WIDTH },
  card: { borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 130, resizeMode: 'cover' },
  badge: { position: 'absolute', top: 8, left: 8 },
  badgeGradient: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, gap: 3 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  heartButton: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', elevation: 3 },
  infoContainer: { padding: 12 },
  name: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  rating: { fontSize: 12, fontWeight: '600' },
  reviews: { fontSize: 11 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: 'bold' },
  oldPrice: { fontSize: 12, textDecorationLine: 'line-through' },
  addButton: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});