import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function CategoryList({ categories, activeCategory, onSelect }) {
  const { theme } = useTheme();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {categories.map((cat) => {
        const isActive = cat.name === activeCategory;
        return (
          <TouchableOpacity key={cat.id} style={[styles.item, { backgroundColor: isActive ? theme.primary : theme.card, borderColor: isActive ? theme.primary : theme.border }]} onPress={() => onSelect(cat.name)} activeOpacity={0.7}>
            <Ionicons name={cat.icon} size={18} color={isActive ? '#fff' : theme.textSecondary} />
            <Text style={[styles.text, { color: isActive ? '#fff' : theme.textSecondary }]}>{cat.name}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingBottom: 16, gap: 10 },
  item: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 25, borderWidth: 1, gap: 6 },
  text: { fontSize: 14, fontWeight: '600' },
});