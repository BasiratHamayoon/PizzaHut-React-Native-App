import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Animated, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

const { width, height } = Dimensions.get('window');

export default function DetailScreen({ navigation, route }) {
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { item } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(item.sizes ? item.sizes[1] || item.sizes[0] : null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const imageScale = useRef(new Animated.Value(1.2)).current;
  const heartScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      Animated.timing(imageScale, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleFavorite = () => {
    toggleFavorite(item);
    Animated.sequence([
      Animated.timing(heartScale, { toValue: 1.4, duration: 150, useNativeDriver: true }),
      Animated.spring(heartScale, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
  };

  const toggleTopping = (topping) => {
    selectedToppings.includes(topping) ? setSelectedToppings(selectedToppings.filter((t) => t !== topping)) : setSelectedToppings([...selectedToppings, topping]);
  };

  const getTotalPrice = () => {
    let base = item.price * quantity;
    let mult = selectedSize === 'Small' ? 0.8 : selectedSize === 'Large' ? 1.3 : selectedSize === 'Extra Large' ? 1.5 : 1;
    base *= mult;
    base += selectedToppings.length * 1.5 * quantity;
    return base.toFixed(2);
  };

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedSize, selectedToppings);
    Alert.alert('Added to Cart! 🛒', `${quantity}x ${item.name}`, [
      { text: 'Continue Shopping', onPress: () => navigation.goBack() },
      { text: 'View Cart', onPress: () => navigation.navigate('Cart') },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View>
          <Animated.Image source={item.image} style={[styles.image, { transform: [{ scale: imageScale }] }]} />
          <LinearGradient colors={['rgba(0,0,0,0.4)', 'transparent', 'transparent', theme.background]} style={styles.imageOverlay} />
          <View style={styles.topBar}>
            <TouchableOpacity style={[styles.backBtn, { backgroundColor: theme.card }]} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={22} color={theme.text} />
            </TouchableOpacity>
            <View style={styles.topRight}>
              <TouchableOpacity style={[styles.backBtn, { backgroundColor: theme.card }]} onPress={() => {}}>
                <Ionicons name="share-outline" size={22} color={theme.text} />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.backBtn, { backgroundColor: theme.card }]} onPress={handleFavorite}>
                <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                  <Ionicons name={isFavorite(item.id) ? 'heart' : 'heart-outline'} size={22} color={isFavorite(item.id) ? theme.primary : theme.text} />
                </Animated.View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.nameRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#FFB800" />
                <Text style={[styles.ratingText, { color: theme.text }]}>{item.rating}</Text>
                <Text style={[styles.reviewsText, { color: theme.textSecondary }]}>({item.reviews} reviews)</Text>
              </View>
            </View>
            <View>
              <Text style={[styles.price, { color: theme.primary }]}>${item.price}</Text>
              {item.oldPrice && <Text style={[styles.oldPrice, { color: theme.textSecondary }]}>${item.oldPrice}</Text>}
            </View>
          </View>

          <Text style={[styles.description, { color: theme.textSecondary }]}>{item.description}</Text>

          <View style={styles.infoRow}>
            {item.calories && <View style={[styles.infoCard, { backgroundColor: theme.card, borderColor: theme.border }]}><Ionicons name="flame-outline" size={20} color={theme.primary} /><Text style={[styles.infoValue, { color: theme.text }]}>{item.calories}</Text><Text style={[styles.infoLabel, { color: theme.textSecondary }]}>kcal</Text></View>}
            {item.prepTime && <View style={[styles.infoCard, { backgroundColor: theme.card, borderColor: theme.border }]}><Ionicons name="time-outline" size={20} color={theme.primary} /><Text style={[styles.infoValue, { color: theme.text }]}>{item.prepTime}</Text><Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Delivery</Text></View>}
            <View style={[styles.infoCard, { backgroundColor: theme.card, borderColor: theme.border }]}><Ionicons name="star-outline" size={20} color={theme.primary} /><Text style={[styles.infoValue, { color: theme.text }]}>{item.rating}</Text><Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Rating</Text></View>
          </View>

          {item.sizes && item.sizes.length > 1 && (
            <>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Select Size</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sizesContainer}>
                {item.sizes.map((size) => (
                  <TouchableOpacity key={size} style={[styles.sizeButton, { backgroundColor: size === selectedSize ? theme.primary : theme.card, borderColor: size === selectedSize ? theme.primary : theme.border }]} onPress={() => setSelectedSize(size)}>
                    <Text style={[styles.sizeText, { color: size === selectedSize ? '#fff' : theme.text }]}>{size}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}

          {item.toppings && item.toppings.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Extra Toppings (+$1.50)</Text>
              <View style={styles.toppingsContainer}>
                {item.toppings.map((topping) => {
                  const sel = selectedToppings.includes(topping);
                  return (
                    <TouchableOpacity key={topping} style={[styles.toppingChip, { backgroundColor: sel ? theme.primary : theme.card, borderColor: sel ? theme.primary : theme.border }]} onPress={() => toggleTopping(topping)}>
                      <Ionicons name={sel ? 'checkmark-circle' : 'add-circle-outline'} size={16} color={sel ? '#fff' : theme.textSecondary} />
                      <Text style={[styles.toppingText, { color: sel ? '#fff' : theme.text }]}>{topping}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          )}

          {item.items && (
            <>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>What's Included</Text>
              {item.items.map((di, idx) => (
                <View key={idx} style={[styles.dealItem, { borderColor: theme.border }]}>
                  <Ionicons name="checkmark-circle" size={20} color={theme.success} />
                  <Text style={[styles.dealItemText, { color: theme.text }]}>{di}</Text>
                </View>
              ))}
            </>
          )}
          <View style={{ height: 120 }} />
        </Animated.View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity style={[styles.quantityBtn, { backgroundColor: theme.inputBg, borderColor: theme.border }]} onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
            <Ionicons name="remove" size={20} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.quantityText, { color: theme.text }]}>{quantity}</Text>
          <TouchableOpacity style={[styles.quantityBtn, { backgroundColor: theme.inputBg, borderColor: theme.border }]} onPress={() => setQuantity(quantity + 1)}>
            <Ionicons name="add" size={20} color={theme.text} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={handleAddToCart} activeOpacity={0.9} style={{ flex: 1 }}>
          <LinearGradient colors={[theme.gradient1, theme.gradient2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.addToCartButton}>
            <Ionicons name="cart" size={20} color="#fff" />
            <Text style={styles.addToCartText}>Add to Cart</Text>
            <Text style={styles.totalPrice}>${getTotalPrice()}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width, height: height * 0.4, resizeMode: 'cover' },
  imageOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { position: 'absolute', top: 50, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  topRight: { flexDirection: 'row', gap: 10 },
  backBtn: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', elevation: 3 },
  content: { paddingHorizontal: 20, marginTop: -30, paddingTop: 24 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 6 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 14, fontWeight: '600' },
  reviewsText: { fontSize: 13 },
  price: { fontSize: 24, fontWeight: 'bold' },
  oldPrice: { fontSize: 16, textDecorationLine: 'line-through', textAlign: 'right' },
  description: { fontSize: 15, lineHeight: 22, marginBottom: 20 },
  infoRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  infoCard: { flex: 1, alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, gap: 4 },
  infoValue: { fontSize: 14, fontWeight: 'bold' },
  infoLabel: { fontSize: 11 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  sizesContainer: { gap: 10, marginBottom: 24 },
  sizeButton: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 14, borderWidth: 1.5 },
  sizeText: { fontSize: 14, fontWeight: '600' },
  toppingsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  toppingChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 25, borderWidth: 1, gap: 6 },
  toppingText: { fontSize: 13, fontWeight: '500' },
  dealItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, gap: 10 },
  dealItemText: { fontSize: 15 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 30, borderTopWidth: 1, gap: 14 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  quantityBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  quantityText: { fontSize: 18, fontWeight: 'bold' },
  addToCartButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 14, gap: 8, elevation: 5 },
  addToCartText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  totalPrice: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 4 },
});