import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockMeals, categories } from '../data/mockData';
import MealCard from '../components/MealCard';
import { useFavorites } from '../context/FavoritesContext';

export default function ExploreScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const filteredMeals = useMemo(() => {
    if (selectedCategory === 'All') return mockMeals;
    return mockMeals.filter(meal => meal.category === selectedCategory);
  }, [selectedCategory]);

  const handleMealPress = (mealId) => {
    navigation.navigate('MealDetail', { mealId });
  };

  const handleFavoriteToggle = (mealId) => {
    const meal = mockMeals.find(item => item.id === mealId);
    if (!meal) return;
    if (isFavorite(mealId)) {
      removeFavorite(mealId);
    } else {
      addFavorite(meal);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Browse tasty meals and restaurants</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[styles.categoryButton, selectedCategory === category && styles.categoryButtonActive]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>{category}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.list}>
        {filteredMeals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            onPress={() => handleMealPress(meal.id)}
            onFavoritePress={() => handleFavoriteToggle(meal.id)}
            isFavorite={isFavorite(meal.id)}
            variant="list"
          />
        ))}
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  title: { fontSize: 28, fontWeight: '700', color: '#1a1a1a' },
  subtitle: { marginTop: 6, fontSize: 15, color: '#666' },
  categories: { marginTop: 16, paddingLeft: 20 },
  categoryButton: {
    marginRight: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ececec',
  },
  categoryButtonActive: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  categoryText: { color: '#333', fontWeight: '600' },
  categoryTextActive: { color: '#fff' },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  footer: { height: 30 },
});