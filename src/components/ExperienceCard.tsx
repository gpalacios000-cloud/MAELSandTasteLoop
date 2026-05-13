import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Experience } from '../types';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants';

interface Props {
  experience: Experience;
  onPress: () => void;
}

export default function ExperienceCard({ experience, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.body}>
        <Text style={styles.category}>{experience.category.replace('-', ' ').toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>{experience.title}</Text>
        <Text style={styles.chef}>{experience.chef}</Text>
        <Text style={styles.location}>{experience.location}</Text>
        <View style={styles.footer}>
          <View style={styles.ratingRow}>
            <Text style={styles.rating}>★ {experience.rating.toFixed(1)}</Text>
            <Text style={styles.reviewCount}>({experience.reviewCount})</Text>
          </View>
          <Text style={styles.price}>
            {experience.currency} {experience.price.toLocaleString()}
            <Text style={styles.perPerson}> / person</Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  imagePlaceholder: { height: 180, backgroundColor: COLORS.accent },
  body: { padding: SPACING.md },
  category: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: COLORS.primary, letterSpacing: 0.8 },
  title: { fontSize: FONT_SIZE.lg, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.xs },
  chef: { fontSize: FONT_SIZE.sm, color: COLORS.textSecondary, marginTop: 2 },
  location: { fontSize: FONT_SIZE.sm, color: COLORS.textMuted, marginTop: 2 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.textPrimary },
  reviewCount: { fontSize: FONT_SIZE.sm, color: COLORS.textMuted },
  price: { fontSize: FONT_SIZE.md, fontWeight: '700', color: COLORS.primary },
  perPerson: { fontSize: FONT_SIZE.sm, fontWeight: '400', color: COLORS.textSecondary },
});
