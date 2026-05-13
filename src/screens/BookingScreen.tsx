import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS, SPACING, FONT_SIZE } from '../constants';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route }: Props) {
  const { experienceId } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reserve Your Spot</Text>
      <Text style={styles.subtitle}>Experience ID: {experienceId}</Text>
      <Text style={styles.placeholder}>Booking form coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  title: { fontSize: FONT_SIZE.xxl, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.lg },
  subtitle: { fontSize: FONT_SIZE.md, color: COLORS.textSecondary, marginTop: SPACING.sm },
  placeholder: { fontSize: FONT_SIZE.md, color: COLORS.textMuted, marginTop: SPACING.xl },
});
