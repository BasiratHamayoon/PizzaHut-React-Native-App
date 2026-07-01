import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Animated, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import ThemeToggle from '../../components/ThemeToggle';
import SearchBar from '../../components/SearchBar';
import BannerSlider from '../../components/BannerSlider';
import CategoryList from '../../components/CategoryList';
import SectionHeader from '../../components/SectionHeader';
import PizzaCard from '../../components/PizzaCard';
import DealCard from '../../components/DealCard';
import { banners, categories, pizzas, deals, sides, drinks } from '../../data/menuData';

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const { addToCart, getCartCount } = useCart();
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Pizza');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const cartBounce = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleAddToCart = (item) => {
    addToCart(item);
    Animated.sequence([
      Animated.timing(cartBounce, { toValue: 1.3, duration: 150, useNativeDriver: true }),
      Animated.spring(cartBounce, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
  };

  const getFilteredItems = () => {
    let items = activeCategory === 'Sides' ? sides : activeCategory === 'Drinks' ? drinks : pizzas;
    if (searchText) items = items.filter((item) => item.name.toLowerCase().includes(searchText.toLowerCase()));
    return items;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <View style={styles.header}>
            <View>
              <Text style={[styles.greeting, { color: theme.textSecondary }]}>Delivering to</Text>
              <TouchableOpacity style={styles.locationRow}>
                <Ionicons name="location" size={18} color={theme.primary} />
                <Text style={[styles.location, { color: theme.text }]}>123 Main Street</Text>
                <Ionicons name="chevron-down" size={16} color={theme.primary} />
              </TouchableOpacity>
            </View>
            <View style={styles.headerRight}>
              <ThemeToggle style={{ position: 'relative', top: 0, right: 0 }} />
              <TouchableOpacity style={[styles.notifButton, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Ionicons name="notifications-outline" size={22} color={theme.text} />
                <View style={[styles.notifDot, { backgroundColor: theme.primary }]} />
              </TouchableOpacity>
            </View>
          </View>

          <SearchBar value={searchText} onChangeText={setSearchText} onClear={() => setSearchText('')} />
          <BannerSlider banners={banners} />
          <CategoryList categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />

          {activeCategory === 'Deals' ? (
            <>
              <SectionHeader title="🔥 Hot Deals" />
              <FlatList data={deals} renderItem={({ item }) => <DealCard item={item} onPress={() => navigation.navigate('Detail', { item })} />} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }} />
            </>
          ) : (
            <>
              <SectionHeader title={`🍕 Popular ${activeCategory}`} onSeeAll={() => navigation.navigate('AllPizzas', { category: activeCategory })} />
              <View style={styles.gridContainer}>
                {getFilteredItems().map((item) => (
                  <PizzaCard key={item.id} item={item} onPress={() => navigation.navigate('Detail', { item })} onAddToCart={() => handleAddToCart(item)} />
                ))}
              </View>
            </>
          )}

          {activeCategory === 'Pizza' && (
            <>
              <View style={{ height: 20 }} />
              <SectionHeader title="🔥 Today's Deals" onSeeAll={() => setActiveCategory('Deals')} />
              <FlatList data={deals} renderItem={({ item }) => <DealCard item={item} onPress={() => navigation.navigate('Detail', { item })} />} keyExtractor={(item) => item.id} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }} />
            </>
          )}

          <View style={{ height: 20 }} />
          <View style={styles.promoContainer}>
            <LinearGradient colors={[theme.gradient1, theme.gradient3]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.promoGradient}>
              <View style={styles.promoContent}>
                <View style={styles.promoLeft}>
                  <Text style={styles.promoTitle}>Free Delivery!</Text>
                  <Text style={styles.promoSubtitle}>On orders above $25{'\n'}Use code: FREEDEL</Text>
                  <TouchableOpacity style={styles.promoButton}><Text style={styles.promoButtonText}>Order Now</Text></TouchableOpacity>
                </View>
                <Ionicons name="bicycle" size={80} color="rgba(255,255,255,0.3)" />
              </View>
            </LinearGradient>
          </View>
          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  greeting: { fontSize: 13, marginBottom: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  location: { fontSize: 16, fontWeight: 'bold' },
  headerRight: { flexDirection: 'row', gap: 10 },
  notifButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1, position: 'relative' },
  notifDot: { width: 8, height: 8, borderRadius: 4, position: 'absolute', top: 10, right: 10 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 10 },
  promoContainer: { paddingHorizontal: 20 },
  promoGradient: { borderRadius: 18, overflow: 'hidden' },
  promoContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  promoLeft: { flex: 1 },
  promoTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 6 },
  promoSubtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 20, marginBottom: 14 },
  promoButton: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 25, alignSelf: 'flex-start' },
  promoButtonText: { color: '#E31837', fontWeight: 'bold', fontSize: 14 },
});