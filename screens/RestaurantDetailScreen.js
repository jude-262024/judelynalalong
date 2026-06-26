import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockRestaurants } from '../data/mockData';

export default function RestaurantDetailScreen({ route }) {
  const { restaurantId } = route.params || {};
  const restaurant = mockRestaurants.find(item => item.id === restaurantId);

  if (!restaurant) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackText}>Restaurant not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <View style={styles.infoRow}>
          <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
          <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
        </View>
        <Text style={styles.meta}>{restaurant.deliveryTime} min delivery</Text>
        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.detail}>{restaurant.address}</Text>
        <Text style={styles.detail}>{restaurant.phone}</Text>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={18} color="#fff" />
          <Text style={styles.callButtonText}>Call Restaurant</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 260, resizeMode: 'cover' },
  content: { padding: 20 },
  name: { fontSize: 28, fontWeight: '800', color: '#1a1a1a' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  cuisine: { fontSize: 15, color: '#666' },
  rating: { fontSize: 15, color: '#666' },
  meta: { marginTop: 12, fontSize: 15, color: '#888' },
  sectionTitle: { marginTop: 22, fontSize: 18, fontWeight: '700', color: '#1a1a1a' },
  detail: { marginTop: 10, fontSize: 15, color: '#555' },
  callButton: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 14,
  },
  callButtonText: { marginLeft: 10, color: '#fff', fontSize: 16, fontWeight: '700' },
  fallback: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  fallbackText: { fontSize: 16, color: '#888' },
});