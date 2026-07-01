import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

export default function OrderCard({ order, onPress, onTrack }) {
  const { theme } = useTheme();

  const getStatusColor = () => {
    switch (order.status) {
      case 'Preparing': return '#FFB800';
      case 'On the way': return '#3B82F6';
      case 'Delivered': return '#4CAF50';
      default: return theme.textSecondary;
    }
  };

  const getStatusIcon = () => {
    switch (order.status) {
      case 'Preparing': return 'restaurant';
      case 'On the way': return 'bicycle';
      case 'Delivered': return 'checkmark-circle';
      default: return 'time';
    }
  };

  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.orderId, { color: theme.textSecondary }]}>Order #{order.id}</Text>
          <Text style={[styles.date, { color: theme.textSecondary }]}>{order.date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          <Ionicons name={getStatusIcon()} size={14} color={getStatusColor()} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>{order.status}</Text>
        </View>
      </View>
      <View style={styles.itemsList}>
        <Text style={[styles.items, { color: theme.text }]} numberOfLines={2}>{order.items}</Text>
      </View>
      <View style={styles.footer}>
        <Text style={[styles.total, { color: theme.primary }]}>${order.total}</Text>
        {order.status !== 'Delivered' && (
          <TouchableOpacity onPress={onTrack}>
            <LinearGradient colors={[theme.gradient1, theme.gradient2]} style={styles.trackBtn}>
              <Ionicons name="location" size={14} color="#fff" />
              <Text style={styles.trackText}>Track</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        {order.status === 'Delivered' && (
          <TouchableOpacity style={[styles.reorderBtn, { borderColor: theme.primary }]}>
            <Text style={[styles.reorderText, { color: theme.primary }]}>Reorder</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  orderId: { fontSize: 13, fontWeight: '600' },
  date: { fontSize: 12, marginTop: 2 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, gap: 4 },
  statusText: { fontSize: 12, fontWeight: '600' },
  itemsList: { marginBottom: 12 },
  items: { fontSize: 14, lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  total: { fontSize: 18, fontWeight: 'bold' },
  trackBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, gap: 4 },
  trackText: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  reorderBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5 },
  reorderText: { fontSize: 13, fontWeight: 'bold' },
});