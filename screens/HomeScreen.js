// screens/HomeScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import MealCard from '../components/MealCard';
import { mockMeals, mockRestaurants } from '../data/mockData';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [suggestedMeal, setSuggestedMeal] = useState(null);
  const [recentMeals, setRecentMeals] = useState([]);
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  const getRandomMeal = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * mockMeals.length);
    return mockMeals[randomIndex];
  }, []);

  const handleFeelingLucky = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const meal = getRandomMeal();
      setSuggestedMeal(meal);
      setLoading(false);
      navigation.navigate('MealDetail', { mealId: meal.id });
    }, 600);
  }, [getRandomMeal, navigation]);

  const getQuickSuggestions = useCallback(() => {
    const shuffled = [...mockMeals].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  }, []);

  const [quickSuggestions, setQuickSuggestions] = useState([]);

  useEffect(() => {
    setQuickSuggestions(getQuickSuggestions());
    setSuggestedMeal(getRandomMeal());
    setRecentMeals(mockMeals.slice(0, 3));
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setQuickSuggestions(getQuickSuggestions());
      setSuggestedMeal(getRandomMeal());
      setRefreshing(false);
    }, 1000);
  }, [getQuickSuggestions, getRandomMeal]);

  const handleMealPress = (mealId) => {
    navigation.navigate('MealDetail', { mealId });
  };

  const handleToggleFavorite = (mealId) => {
    const meal = mockMeals.find(m => m.id === mealId);
    if (!meal) return;
    if (isFavorite(mealId)) {
      removeFavorite(mealId);
    } else {
      addFavorite(meal);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B35" />
      }
    >
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>🍔 What to eat?</Text>
          <Text style={styles.heroSubtitle}>Let LazyEats decide for you</Text>
          <TouchableOpacity
            style={styles.luckyButton}
            onPress={handleFeelingLucky}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <>
                <Ionicons name="dice" size={24} color="#fff" />
                <Text style={styles.luckyButtonText}>I'm Feeling Lucky</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
        <View style={styles.heroEmoji}>
          <Text style={styles.heroEmojiText}>😴</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>⚡ Quick Picks</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickSuggestionsContainer}
        >
          {quickSuggestions.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              onPress={() => handleMealPress(meal.id)}
              onFavoritePress={() => handleToggleFavorite(meal.id)}
              isFavorite={isFavorite(meal.id)}
              variant="horizontal"
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🕐 Recent Eats</Text>
        </View>
        {recentMeals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            onPress={() => handleMealPress(meal.id)}
            onFavoritePress={() => handleToggleFavorite(meal.id)}
            isFavorite={isFavorite(meal.id)}
            variant="list"
          />
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🏪 Featured</Text>
        </View>
        {mockRestaurants.slice(0, 1).map((restaurant) => (
          <TouchableOpacity
            key={restaurant.id}
            style={styles.featuredCard}
            onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: restaurant.id })}
          >
            <Image
              source={{ uri: restaurant.image }}
              style={styles.featuredImage}
            />
            <View style={styles.featuredOverlay}>
              <Text style={styles.featuredName}>{restaurant.name}</Text>
              <Text style={styles.featuredCuisine}>{restaurant.cuisine}</Text>
              <View style={styles.featuredRating}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.featuredRatingText}>{restaurant.rating}</Text>
                <Text style={styles.featuredDeliveryTime}>
                  • {restaurant.deliveryTime} min
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  heroSection: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 20,
    paddingVertical: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  heroContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 16,
  },
  luckyButton: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 50,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  luckyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  heroEmoji: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  heroEmojiText: {
    fontSize: 36,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  seeAllText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '500',
  },
  quickSuggestionsContainer: {
    paddingRight: 4,
    gap: 12,
  },
  featuredCard: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 180,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  featuredName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  featuredCuisine: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  featuredRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  featuredRatingText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  featuredDeliveryTime: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
  },
  footer: {
    height: 20,
  },
});