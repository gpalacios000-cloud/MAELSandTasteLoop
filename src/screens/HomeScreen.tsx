import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { ExperienceCategory } from '../types';
import { supabase } from '../lib/supabase';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS } from '../constants';
import { EXPERIENCES, CARD_COLORS } from '../data/experiences';
import ExperienceCard from '../components/ExperienceCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type CategoryFilter = ExperienceCategory | 'all';

const CATEGORIES: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'private-dining', label: 'Private Dining' },
  { key: 'cooking-class', label: 'Cooking Class' },
  { key: 'food-tour', label: 'Food Tour' },
  { key: 'chef-table', label: "Chef's Table" },
  { key: 'market-visit', label: 'Market Visit' },
];

export default function HomeScreen({ navigation }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [firstName, setFirstName] = useState('');

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();
      if (data?.full_name) setFirstName(data.full_name.split(' ')[0]);
    })();
  }, []);

  function handleSignOut() {
    Alert.alert('Sign out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => supabase.auth.signOut() },
    ]);
  }

  const filtered =
    selectedCategory === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.category === selectedCategory);

  const featured = EXPERIENCES.slice(0, 3);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.name}>{firstName || 'Taste Loop'}</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={handleSignOut} activeOpacity={0.8}>
            <Text style={styles.avatarText}>
              {firstName ? firstName[0].toUpperCase() : 'T'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Explore')}
          activeOpacity={0.7}
        >
          <Text style={styles.searchIcon}>○</Text>
          <Text style={styles.searchPlaceholder}>Search experiences in Abu Dhabi…</Text>
        </TouchableOpacity>

        {/* Category pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pills}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[styles.pill, selectedCategory === cat.key && styles.pillActive]}
              onPress={() => setSelectedCategory(cat.key)}
              activeOpacity={0.8}
            >
              <Text style={[styles.pillText, selectedCategory === cat.key && styles.pillTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured: This Week */}
        {selectedCategory === 'all' && (
          <>
            <View style={styles.sectionRow}>
              <Text style={styles.sectionTitle}>This Week</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
                <Text style={styles.sectionLink}>See all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
            >
              {featured.map((exp) => (
                <TouchableOpacity
                  key={exp.id}
                  style={styles.featuredCard}
                  onPress={() => navigation.navigate('ExperienceDetail', { id: exp.id })}
                  activeOpacity={0.9}
                >
                  <View style={[styles.featuredImage, { backgroundColor: CARD_COLORS[exp.category] }]}>
                    <View style={styles.featuredOverlay}>
                      <View style={styles.featuredBadge}>
                        <Text style={styles.featuredBadgeText}>
                          {CATEGORIES.find((c) => c.key === exp.category)?.label}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.featuredTitle} numberOfLines={2}>
                          {exp.title}
                        </Text>
                        <View style={styles.featuredMeta}>
                          <Text style={styles.featuredRating}>★ {exp.rating.toFixed(1)}</Text>
                          <Text style={styles.featuredPrice}>
                            {exp.currency} {exp.price.toLocaleString()} / person
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  <View style={styles.featuredFooter}>
                    <Text style={styles.featuredChef}>{exp.chef}</Text>
                    <Text style={styles.featuredLocation}>{exp.location}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* Experiences list */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'all'
              ? 'All Experiences'
              : CATEGORIES.find((c) => c.key === selectedCategory)?.label}
          </Text>
          <Text style={styles.sectionCount}>{filtered.length} found</Text>
        </View>

        <View style={styles.list}>
          {filtered.map((exp) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              onPress={() => navigation.navigate('ExperienceDetail', { id: exp.id })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: { flex: 1 },
  content: { paddingBottom: SPACING.xxl },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  greeting: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
  },
  name: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  searchIcon: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.textMuted,
  },
  searchPlaceholder: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
    flex: 1,
  },

  pills: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  pill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 7,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  pillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pillText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  pillTextActive: {
    color: '#fff',
    fontWeight: '600',
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sectionLink: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.primary,
    fontWeight: '500',
  },
  sectionCount: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textMuted,
  },

  featuredList: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  featuredCard: {
    width: 295,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  featuredImage: {
    height: 195,
    width: '100%',
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.32)',
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  featuredBadgeText: {
    color: '#fff',
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  featuredTitle: {
    color: '#fff',
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    lineHeight: 23,
    marginBottom: SPACING.xs,
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredRating: {
    color: '#FFD97D',
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  featuredPrice: {
    color: '#fff',
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
  },
  featuredFooter: {
    padding: SPACING.md,
  },
  featuredChef: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  featuredLocation: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textMuted,
    marginTop: 2,
  },

  list: {
    paddingHorizontal: SPACING.lg,
  },
});
