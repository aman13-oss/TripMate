import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { ExplorePlace } from '@/features/places/types';

type Props = {
  place: ExplorePlace;
  onPress: (id: string) => void;
};

const categoryIcons = {
  hotel: '🏨',
  restaurant: '🍽️',
  cafe: '☕',
  attraction: '🏞️',
  park: '🌳',
  museum: '🏛️',
};

export function PlaceCard({ place, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.category}`}
      onPress={() => onPress(place.id)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          opacity: pressed ? 0.7 : 1,
        },
      ]}>
      <View style={[
        styles.image,
        { backgroundColor: theme.backgroundSelected },
      ]}>
        <ThemedText style={styles.icon}>
          {categoryIcons[place.category]}
        </ThemedText>
      </View>

      <View style={styles.content}>
        <ThemedText type="smallBold">
          {place.name}
        </ThemedText>
        <ThemedText style={styles.category}>
          {place.category}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {place.location}
        </ThemedText>
      </View>

      <ThemedText>›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    gap: 14,
    minHeight: 100,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 30,
    lineHeight: 40,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  category: {
    fontSize: 13,
    textTransform: 'capitalize',
  },
});
