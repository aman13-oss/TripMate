import { useState } from 'react';
import { useRouter, type Href } from 'expo-router';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { PlaceCard } from '@/components/places/PlaceCard';
import { ExploreState } from '@/components/places/ExploreState';
import { useTheme } from '@/hooks/use-theme';
import { BottomTabInset, MaxContentWidth } from '@/constants/theme';
import { mockPlaces } from '@/features/places/mockPlaces';
import { filterPlaces } from '@/features/places/filterPlaces';
import type { CategoryFilter } from '@/features/places/types';

const categories: { label: string; value: CategoryFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Hotels', value: 'hotel' },
  { label: 'Restaurants', value: 'restaurant' },
  { label: 'Cafes', value: 'cafe' },
  { label: 'Attractions', value: 'attraction' },
  { label: 'Parks', value: 'park' },
  { label: 'Museums', value: 'museum' },
];

export default function ExploreScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [category, setCategory] =
    useState<CategoryFilter>('all');

  const [data, setData] = useState<typeof mockPlaces>(mockPlaces);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  function loadPlaces() {
    setLoading(true);
    setError(false);

    try {
      setData(mockPlaces);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }


  const places = filterPlaces(data, query, category);

  function resetFilters() {
    setQuery('');
    setCategory('all');
  }

  function handlePlacePress(id: string) {
    // The Place Details route will be implemented separately.
    router.push({
      pathname: '/place/[id]',
      params: { id },
    } as unknown as Href);
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.scrollContent,
        {
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + BottomTabInset +
            (Platform.OS === 'web' ? 120 : 24),
        },
      ]}>

      <View style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="smallBold" themeColor="textSecondary">
            DISCOVER SOMETHING NEW
          </ThemedText>

          <ThemedText type="title" style={styles.title}>
            Explore Places
          </ThemedText>

          <ThemedText themeColor="textSecondary">
            Find your next favourite destination.
          </ThemedText>
        </View>

        <View style={[
          styles.searchBox,
          { backgroundColor: theme.backgroundElement },
        ]}>
          <ThemedText style={styles.searchIcon}>⌕</ThemedText>

          <TextInput
            accessibilityLabel="Search places"
            placeholder="Search places..."
            placeholderTextColor={theme.textSecondary}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            style={[styles.input, { color: theme.text }]}
          />

          {query.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery('')}
              style={styles.clearButton}>
              <ThemedText>×</ThemedText>
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}>
          {categories.map((item) => {
            const selected = category === item.value;

            return (
              <Pressable
                key={item.value}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setCategory(item.value)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected
                      ? '#14796C'
                      : theme.backgroundElement,
                  },
                ]}>
                <ThemedText
                  type="smallBold"
                  style={selected ? { color: '#ffffff' } : undefined}>
                  {item.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.resultsHeader}>
          <ThemedText type="subtitle" style={styles.resultsTitle}>
            Discover places
          </ThemedText>

          <ThemedText type="small" themeColor="textSecondary">
            {places.length} {places.length === 1 ? 'result' : 'results'}
          </ThemedText>
        </View>

        <ThemedText type="small" themeColor="textSecondary">
          Preview · Sample places only
        </ThemedText>

        <View style={styles.list}>
          {loading ? (
            <ExploreState state="loading" />
          ) : error ? (
            <ExploreState state="error" onAction={loadPlaces} />
          ) : places.length === 0 ? (
            <ExploreState
              state="empty"
              onAction={resetFilters}
            />
          ) : (
            places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onPress={handlePlacePress}
              />
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: 20,
  },
  header: {
    gap: 8,
  },
  title: {
    fontSize: 36,
    lineHeight: 44,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    minHeight: 56,
    gap: 10,
  },
  searchIcon: {
    fontSize: 28,
    lineHeight: 32,
  },
  input: {
    flex: 1,
    fontSize: 16,
    minHeight: 48,
  },
  clearButton: {
    minHeight: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categories: {
    gap: 8,
  },
  chip: {
    paddingHorizontal: 18,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 24,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  resultsTitle: {
    fontSize: 22,
    lineHeight: 30,
  },
  list: {
    gap: 12,
  },
});
