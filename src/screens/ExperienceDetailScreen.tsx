import React, { useLayoutEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants';
import { EXPERIENCES, CARD_COLORS } from '../data/experiences';

type Props = NativeStackScreenProps<RootStackParamList, 'ExperienceDetail'>;

const INCLUDED = [
  'Welcome refreshments',
  'All ingredients & equipment',
  'Recipe cards to take home',
  'Complimentary photos',
];

const CATEGORY_LABELS: Record<string, string> = {
  'private-dining': 'Private Dining',
  'cooking-class': 'Cooking Class',
  'food-tour': 'Food Tour',
  'chef-table': "Chef's Table",
  'market-visit': 'Market Visit',
};

export default function ExperienceDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const exp = EXPERIENCES.find((e) => e.id === id);

  if (!exp) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Experience not found.</Text>
      </View>
    );
  }

  const durationHrs = Math.floor(exp.duration / 60);
  const durationMins = exp.duration % 60;
  const durationLabel =
    durationMins > 0 ? `${durationHrs}h ${durationMins}m` : `${durationHrs} hrs`;

  const hostInitial = exp.chef.split(' ').pop()?.[0]?.toUpperCase() ?? 'C';

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero image ── */}
        <View style={[styles.hero, { backgroundColor: CARD_COLORS[exp.category] }]}>
          <View style={styles.heroOverlay}>
            {/* Back button */}
            <TouchableOpacity
              style={[styles.backButton, { top: insets.top + SPACING.sm }]}
              onPress={() => navigation.goBack()}
              activeOpacity={0.85}
            >
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>

            {/* Category badge */}
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>
                {CATEGORY_LABELS[exp.category]}
              </Text>
            </View>
          </View>
        </View>

        {/* ── Body ── */}
        <View style={styles.body}>

          {/* Title + rating */}
          <Text style={styles.title}>{exp.title}</Text>

          <View style={styles.ratingRow}>
            <Text style={styles.stars}>★ {exp.rating.toFixed(1)}</Text>
            <Text style={styles.reviewCount}>({exp.reviewCount} reviews)</Text>
            <View style={styles.dot} />
            <Text style={styles.location}>◎ {exp.location}</Text>
          </View>

          {/* Stats strip */}
          <View style={styles.statsStrip}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{durationLabel}</Text>
              <Text style={styles.statLabel}>Duration</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>Up to {exp.maxGuests}</Text>
              <Text style={styles.statLabel}>Guests</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue} numberOfLines={1}>
                {exp.currency} {exp.price.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Per person</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionHeading}>About this experience</Text>
          <Text style={styles.description}>{exp.description}</Text>

          {/* What's included */}
          <Text style={styles.sectionHeading}>What's included</Text>
          {INCLUDED.map((item) => (
            <View key={item} style={styles.includeRow}>
              <View style={styles.checkCircle}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
              <Text style={styles.includeText}>{item}</Text>
            </View>
          ))}

          {/* Host card */}
          <Text style={styles.sectionHeading}>Your host</Text>
          <View style={styles.hostCard}>
            <View style={styles.hostAvatar}>
              <Text style={styles.hostAvatarText}>{hostInitial}</Text>
            </View>
            <View style={styles.hostInfo}>
              <Text style={styles.hostName}>{exp.chef}</Text>
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>Verified Host</Text>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* ── Sticky bottom bar ── */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + SPACING.md }]}>
        <View>
          <Text style={styles.priceAmount}>
            {exp.currency} {exp.price.toLocaleString()}
          </Text>
          <Text style={styles.priceLabel}>per person</Text>
        </View>
        <TouchableOpacity
          style={styles.reserveButton}
          onPress={() => navigation.navigate('Booking', { experienceId: exp.id })}
          activeOpacity={0.85}
        >
          <Text style={styles.reserveText}>Reserve Your Spot</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: { flex: 1 },

  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  notFoundText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textMuted,
  },

  // Hero
  hero: {
    height: 320,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.28)',
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  backButton: {
    position: 'absolute',
    left: SPACING.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 32,
    marginLeft: -2,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    marginTop: 'auto',
  },
  heroBadgeText: {
    color: '#fff',
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  // Body
  body: {
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 34,
    marginBottom: SPACING.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  stars: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.primary,
  },
  reviewCount: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.textMuted,
  },
  location: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },

  // Stats strip
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
  },
  statItem: {
    flex: 1,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },

  // Sections
  sectionHeading: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
    lineHeight: 24,
    marginBottom: SPACING.xl,
  },

  // What's included
  includeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.success + '22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.success,
    fontWeight: '700',
  },
  includeText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textSecondary,
  },

  // Host card
  hostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginTop: SPACING.sm,
  },
  hostAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostAvatarText: {
    color: '#fff',
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  hostInfo: {
    gap: 6,
  },
  hostName: {
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  verifiedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.success + '18',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: COLORS.success + '44',
  },
  verifiedText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.success,
    fontWeight: '600',
  },

  // Bottom bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 10,
  },
  priceAmount: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  priceLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  reserveButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  reserveText: {
    color: '#fff',
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
});
