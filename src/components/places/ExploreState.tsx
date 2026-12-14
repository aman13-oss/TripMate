import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  state: 'loading' | 'empty' | 'error';
  onAction?: () => void;
};

export function ExploreState({ state, onAction }: Props) {
  const theme = useTheme();

  if (state === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.text} />
        <ThemedText>Loading places...</ThemedText>
      </View>
    );
  }

  const isEmpty = state === 'empty';

  return (
    <View style={styles.container}>
      <ThemedText style={styles.icon}>
        {isEmpty ? '🔍' : '⚠️'}
      </ThemedText>

      <ThemedText type="smallBold">
        {isEmpty ? 'No places found' : 'Unable to load places'}
      </ThemedText>

      <ThemedText
        themeColor="textSecondary"
        style={styles.message}>
        {isEmpty
          ? 'Try another search or select a different category.'
          : 'Something went wrong. Please try again.'}
      </ThemedText>

      {onAction && (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          style={[
            styles.button,
            { backgroundColor: theme.backgroundSelected },
          ]}>
          <ThemedText type="smallBold">
            {isEmpty ? 'Reset filters' : 'Try again'}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
    minHeight: 240,
  },
  icon: {
    fontSize: 36,
    lineHeight: 48,
  },
  message: {
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
});
