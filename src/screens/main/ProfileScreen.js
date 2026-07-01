import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../../components/ThemeToggle';

export default function ProfileScreen({ navigation }) {
  const { theme, isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  }, []);

  const menuItems = [
    { icon: 'person-outline', title: 'Edit Profile', screen: 'EditProfile' },
    { icon: 'location-outline', title: 'Delivery Addresses', screen: null },
    { icon: 'card-outline', title: 'Payment Methods', screen: null },
    { icon: 'notifications-outline', title: 'Notifications', screen: null },
    { icon: 'shield-checkmark-outline', title: 'Privacy & Security', screen: null },
    { icon: 'help-circle-outline', title: 'Help & Support', screen: null },
    { icon: 'document-text-outline', title: 'Terms & Conditions', screen: null },
    { icon: 'star-outline', title: 'Rate Us', screen: null },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} showsVerticalScrollIndicator={false}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={styles.profileHeader}>
          <LinearGradient colors={[theme.gradient1, theme.gradient3]} style={styles.avatar}>
            <Ionicons name="person" size={40} color="#fff" />
          </LinearGradient>
          <Text style={[styles.name, { color: theme.text }]}>{user?.name || 'John Doe'}</Text>
          <Text style={[styles.email, { color: theme.textSecondary }]}>{user?.email || 'john@example.com'}</Text>
        </View>

        <View style={styles.statsRow}>
          {[{ label: 'Orders', value: '23', icon: 'receipt' }, { label: 'Points', value: '1,250', icon: 'star' }, { label: 'Coupons', value: '3', icon: 'pricetag' }].map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Ionicons name={stat.icon} size={20} color={theme.primary} />
              <Text style={[styles.statValue, { color: theme.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.themeRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name={isDark ? 'moon' : 'sunny'} size={22} color={theme.secondary} />
          <Text style={[styles.themeText, { color: theme.text }]}>Dark Mode</Text>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeSwitch, { backgroundColor: isDark ? theme.primary : theme.border }]}>
            <Animated.View style={[styles.themeDot, { marginLeft: isDark ? 22 : 2 }]} />
          </TouchableOpacity>
        </View>

        <View style={[styles.menuContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={[styles.menuItem, index < menuItems.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]} onPress={() => item.screen && navigation.navigate(item.screen)}>
              <Ionicons name={item.icon} size={22} color={theme.primary} />
              <Text style={[styles.menuText, { color: theme.text }]}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={18} color={theme.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.logoutButton, { borderColor: theme.error }]} onPress={logout}>
          <Ionicons name="log-out-outline" size={22} color={theme.error} />
          <Text style={[styles.logoutText, { color: theme.error }]}>Log Out</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: theme.textSecondary }]}>Pizza Hut v1.0.0</Text>
        <View style={{ height: 100 }} />
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { alignItems: 'center', paddingTop: 60, paddingBottom: 20 },
  avatar: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', marginBottom: 14, elevation: 8 },
  name: { fontSize: 22, fontWeight: 'bold' },
  email: { fontSize: 14, marginTop: 4 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 16 },
  statCard: { flex: 1, alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, gap: 4 },
  statValue: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { fontSize: 12 },
  themeRow: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16, gap: 10 },
  themeText: { flex: 1, fontSize: 15, fontWeight: '600' },
  themeSwitch: { width: 48, height: 26, borderRadius: 13, justifyContent: 'center' },
  themeDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
  menuContainer: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, marginBottom: 16, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuText: { flex: 1, fontSize: 15 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 20, padding: 16, borderRadius: 14, borderWidth: 1.5, gap: 8, marginBottom: 16 },
  logoutText: { fontSize: 16, fontWeight: 'bold' },
  version: { textAlign: 'center', fontSize: 13, marginBottom: 20 },
});