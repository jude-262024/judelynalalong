import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockMeals } from '../data/mockData';
import { useFavorites } from '../context/FavoritesContext';

export default function MealDetailScreen({ route, navigation }) {
  const { mealId } = route.params || {};
  const meal = mockMeals.find(item => item.id === mealId);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  if (!meal) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackText}>Meal not found.</Text>
      </View>
    );
  }

  const handleFavoriteToggle = () => {
    if (isFavorite(meal.id)) {
      removeFavorite(meal.id);
    } else {
      addFavorite(meal);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: meal.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.row}> 
          <Text style={styles.title}>{meal.name}</Text>
          <TouchableOpacity onPress={handleFavoriteToggle} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons
              name={isFavorite(meal.id) ? 'heart' : 'heart-outline'}
              size={28}
              color={isFavorite(meal.id) ? '#FF6B35' : '#999'}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>{meal.restaurant}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>⭐ {meal.rating}</Text>
          <Text style={styles.meta}>• {meal.prepTime} min</Text>
          <Text style={styles.meta}>• {meal.calories} cal</Text>
        </View>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{meal.description}</Text>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {meal.ingredients.map((ingredient) => (
          <Text key={ingredient} style={styles.ingredient}>• {ingredient}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 260, resizeMode: 'cover' },
  content: { padding: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a', flex: 1, marginRight: 12 },
  subtitle: { marginTop: 6, fontSize: 16, color: '#666' },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 14, gap: 10 },
  meta: { marginRight: 10, fontSize: 14, color: '#888' },
  sectionTitle: { marginTop: 22, fontSize: 18, fontWeight: '700', color: '#1a1a1a' },
  description: { marginTop: 10, fontSize: 15, lineHeight: 24, color: '#555' },
  ingredient: { marginTop: 8, fontSize: 15, color: '#555' },
  fallback: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  fallbackText: { fontSize: 16, color: '#888' },
});