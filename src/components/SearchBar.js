import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function SearchBar({ value, onChangeText, onClear }) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderColor: isFocused ? theme.primary : theme.border }]}>
      <Ionicons name="search" size={20} color={isFocused ? theme.primary : theme.textSecondary} />
      <TextInput style={[styles.input, { color: theme.text }]} placeholder="Search pizza, deals..." placeholderTextColor={theme.textSecondary} value={value} onChangeText={onChangeText} onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} />
      {value ? (
        <TouchableOpacity onPress={onClear}><Ionicons name="close-circle" size={20} color={theme.textSecondary} /></TouchableOpacity>
      ) : (
        <TouchableOpacity><Ionicons name="options" size={20} color={theme.primary} /></TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, marginHorizontal: 20, marginBottom: 16, borderWidth: 1.5, gap: 10 },
  input: { flex: 1, fontSize: 15 },
});