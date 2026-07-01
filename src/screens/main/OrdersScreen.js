import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import EmptyState from '../../components/EmptyState';

const sampleOrders = [
  {
    id: '5847',
    date: 'Today, 2:30 PM',
    status: 'On the way',
    items: '1x Pepperoni Supreme, 1x Garlic Breadsticks, 1x Coca Cola',
    total: '22.47',
  },
  {
    id: '5832',
    date: 'Yesterday, 7:15 PM',
    status: 'Delivered',
    items: '2x Margherita Classic, 1x Buffalo Wings',
    total: '30.97',
  },
  {
    id: '5801',
    date: 'Jun 28, 12:00 PM',
    status: 'Delivered',
    items: '1x Family Feast Deal',
    total: '29.99',
  },
  {
    id: '5789',
    date: 'Jun 25, 6:45 PM',
    status: 'Delivered',
    items: '1x BBQ Chicken, 1x Loaded Fries, 2x Pepsi',
    total: '26.46',
  },
];

const getStatusColor = (status, theme) => {
  switch (status) {
    case 'Preparing': return '#FFB800';
    case 'On the way': return '#3B82F6';
    case 'Delivered': return '#4CAF50';
    default: return theme.textSecondary;
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'Preparing': return 'restaurant';
    case 'On the way': return 'bicycle';
    case 'Delivered': return 'checkmark-circle';
    default: return 'time';
  }
};

export default function OrdersScreen({ navigation }) {
  const { theme } = useTheme();

  if (sampleOrders.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState
          icon="receipt-outline"
          title="No Orders Yet"
          subtitle="Your order history will appear here"
          buttonTitle="Browse Menu"
          onButtonPress={() => navigation.navigate('HomeTab')}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Orders</Text>
        <TouchableOpacity style={[styles.filterBtn, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="filter" size={18} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {sampleOrders.map((order) => {
          const statusColor = getStatusColor(order.status, theme);
          return (
            <TouchableOpacity
              key={order.id}
              style={[styles.orderCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.8}
            >
              <View style={styles.orderHeader}>
                <View>
                  <Text style={[styles.orderId, { color: theme.text }]}>Order #{order.id}</Text>
                  <Text style={[styles.orderDate, { color: theme.textSecondary }]}>{order.date}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
                  <Ionicons name={getStatusIcon(order.status)} size={14} color={statusColor} />
                  <Text style={[styles.statusText, { color: statusColor }]}>{order.status}</Text>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: theme.border }]} />

              <Text style={[styles.orderItems, { color: theme.textSecondary }]} numberOfLines={2}>
                {order.items}
              </Text>

              <View style={styles.orderFooter}>
                <Text style={[styles.orderTotal, { color: theme.primary }]}>${order.total}</Text>
                <View style={styles.actionButtons}>
                  {order.status !== 'Delivered' && (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('OrderTracking')}
                      style={styles.trackBtnContainer}
                    >
                      <LinearGradient
                        colors={[theme.gradient1, theme.gradient2]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.trackBtn}
                      >
                        <Ionicons name="location" size={14} color="#fff" />
                        <Text style={styles.trackBtnText}>Track</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                  {order.status === 'Delivered' && (
                    <TouchableOpacity style={[styles.reorderBtn, { borderColor: theme.primary }]}>
                      <Ionicons name="refresh" size={14} color={theme.primary} />
                      <Text style={[styles.reorderBtnText, { color: theme.primary }]}>Reorder</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  orderCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  orderDate: {
    fontSize: 12,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  orderItems: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTotal: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  trackBtnContainer: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 4,
  },
  trackBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  reorderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
    gap: 4,
  },
  reorderBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
});