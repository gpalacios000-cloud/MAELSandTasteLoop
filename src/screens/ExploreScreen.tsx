import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import ExperienceCard from '../components/ExperienceCard';
import { COLORS, SPACING, FONT_SIZE } from '../constants';
import { Experience } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Explore'>;

const MOCK_EXPERIENCES: Experience[] = [
  {
    id: '1',
    title: 'Private Emirati Feast',
    chef: 'Chef Fatima Al Hosani',
    location: 'Saadiyat Island, Abu Dhabi',
    price: 450,
    currency: 'AED',
    rating: 4.9,
    reviewCount: 38,
    imageUrl: '',
    category: 'private-dining',
    duration: 180,
    maxGuests: 8,
    description: 'An intimate journey through traditional Emirati cuisine in a private villa setting.',
  },
  {
    id: '2',
    title: 'Spice Souk & Cooking Class',
    chef: 'Chef Rahul Menon',
    location: 'Al Mina, Abu Dhabi',
    price: 280,
    currency: 'AED',
    rating: 4.7,
    reviewCount: 62,
    imageUrl: '',
    category: 'cooking-class',
    duration: 240,
    maxGuests: 12,
    description: 'Visit the historic spice souk then craft a Middle Eastern feast from scratch.',
  },
];

export default function ExploreScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <FlatList
        data={MOCK_EXPERIENCES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<Text style={styles.heading}>All Experiences</Text>}
        renderItem={({ item }) => (
          <ExperienceCard
            experience={item}
            onPress={() => navigation.navigate('ExperienceDetail', { id: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.lg },
  heading: { fontSize: FONT_SIZE.xl, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
});
