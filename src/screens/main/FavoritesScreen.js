import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import PizzaCard from '../../components/PizzaCard';
import EmptyState from '../../components/EmptyState';

export default function FavoritesScreen({ navigation }) {
  const { theme } = useTheme();
  const { favorites } = useFavorites();
  const { addToCart } = useCart();

  if (favorites.length === 0) {
    return <View style={[styles.container, { backgroundColor: theme.background }]}><EmptyState icon="heart-outline" title="No Favorites Yet" subtitle="Tap the heart icon on any item to save it here" buttonTitle="Browse Menu" onButtonPress={() => navigation.navigate('HomeTab')} /></View>;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.headerTitle, { color: theme.text }]}>My Favorites</Text>
      <View style={styles.gridContainer}>
        {favorites.map((item) => (
          <PizzaCard key={item.id} item={item} onPress={() => navigation.navigate('Detail', { item })} onAddToCart={() => addToCart(item)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 10 },
});