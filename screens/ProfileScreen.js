import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFavorites } from '../context/FavoritesContext';

export default function ProfileScreen() {
  const { favorites } = useFavorites();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your favorites</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Saved Meals</Text>
        <Text style={styles.cardText}>{favorites.length} favorite item{favorites.length === 1 ? '' : 's'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8', padding: 20 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a' },
  subtitle: { marginTop: 6, fontSize: 15, color: '#666' },
  card: {
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  cardText: { marginTop: 8, fontSize: 15, color: '#555' },
});