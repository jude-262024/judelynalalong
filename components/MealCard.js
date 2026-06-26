// components/MealCard.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const MealCard = ({
  meal,
  onPress,
  onFavoritePress,
  isFavorite = false,
  variant = 'grid', // 'grid', 'list', 'horizontal'
}) => {
  const isGrid = variant === 'grid';
  const isList = variant === 'list';
  const isHorizontal = variant === 'horizontal';

  if (isHorizontal) {
    return (
      <TouchableOpacity
        style={styles.horizontalCard}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image
          source={{ uri: meal.image }}
          style={styles.horizontalImage}
        />
        <View style={styles.horizontalContent}>
          <Text style={styles.horizontalName} numberOfLines={1}>
            {meal.name}
          </Text>
          <Text style={styles.horizontalRestaurant} numberOfLines={1}>
            {meal.restaurant}
          </Text>
          <View style={styles.horizontalBottom}>
            <Text style={styles.horizontalPrice}>${meal.price.toFixed(2)}</Text>
            <TouchableOpacity onPress={onFavoritePress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={isFavorite ? '#FF6B35' : '#ccc'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (isList) {
    return (
      <TouchableOpacity
        style={styles.listCard}
        onPress={onPress}
        activeOpacity={0.9}
      >
        <Image
          source={{ uri: meal.image }}
          style={styles.listImage}
        />
        <View style={styles.listContent}>
          <Text style={styles.listName} numberOfLines={1}>
            {meal.name}
          </Text>
          <Text style={styles.listRestaurant} numberOfLines={1}>
            {meal.restaurant}
          </Text>
          <View style={styles.listBottom}>
            <Text style={styles.listPrice}>${meal.price.toFixed(2)}</Text>
            <View style={styles.listMeta}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.listRating}>{meal.rating}</Text>
              <Text style={styles.listSeparator}>•</Text>
              <Text style={styles.listTime}>{meal.prepTime}m</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.listFavoriteButton}
          onPress={onFavoritePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? '#FF6B35' : '#ccc'}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  // Grid variant (default)
  const cardWidth = (width - 48) / 2;

  return (
    <TouchableOpacity
      style={[styles.gridCard, { width: cardWidth }]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: meal.image }}
        style={styles.gridImage}
      />
      <View style={styles.gridContent}>
        <Text style={styles.gridName} numberOfLines={1}>
          {meal.name}
        </Text>
        <Text style={styles.gridRestaurant} numberOfLines={1}>
          {meal.restaurant}
        </Text>
        <View style={styles.gridBottom}>
          <Text style={styles.gridPrice}>${meal.price.toFixed(2)}</Text>
          <TouchableOpacity onPress={onFavoritePress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={18}
              color={isFavorite ? '#FF6B35' : '#ccc'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Horizontal variant
  horizontalCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    width: 240,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  horizontalImage: {
    width: 90,
    height: 90,
    resizeMode: 'cover',
  },
  horizontalContent: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  horizontalName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  horizontalRestaurant: {
    fontSize: 13,
    color: '#999',
  },
  horizontalBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  horizontalPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF6B35',
  },

  // List variant
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    alignItems: 'center',
  },
  listImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  listContent: {
    flex: 1,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  listName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  listRestaurant: {
    fontSize: 13,
    color: '#999',
    marginTop: 1,
  },
  listBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  listPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF6B35',
  },
  listMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  listRating: {
    fontSize: 13,
    color: '#555',
  },
  listSeparator: {
    fontSize: 13,
    color: '#ccc',
  },
  listTime: {
    fontSize: 13,
    color: '#999',
  },
  listFavoriteButton: {
    paddingHorizontal: 6,
  },

  // Grid variant
  gridCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 4,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  gridImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  gridContent: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  gridName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  gridRestaurant: {
    fontSize: 12,
    color: '#999',
    marginTop: 1,
  },
  gridBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  gridPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF6B35',
  },
});

export default MealCard;