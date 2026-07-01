import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import SearchBar from '../../components/SearchBar';
import PizzaCard from '../../components/PizzaCard';
import EmptyState from '../../components/EmptyState';
import { pizzas, sides, drinks } from '../../data/menuData';

export default function SearchScreen({ navigation }) {
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const [searchText, setSearchText] = useState('');
  const allItems = [...pizzas, ...sides, ...drinks];
  const filtered = searchText ? allItems.filter((i) => i.name.toLowerCase().includes(searchText.toLowerCase())) : [];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.headerTitle, { color: theme.text }]}>Search</Text>
      <SearchBar value={searchText} onChangeText={setSearchText} onClear={() => setSearchText('')} />
      {searchText && filtered.length === 0 ? (
        <EmptyState icon="search" title="No Results" subtitle={`No items found for "${searchText}"`} />
      ) : (
        <View style={styles.gridContainer}>
          {filtered.map((item) => (
            <PizzaCard key={item.id} item={item} onPress={() => navigation.navigate('Detail', { item })} onAddToCart={() => addToCart(item)} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 16 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 10 },
});