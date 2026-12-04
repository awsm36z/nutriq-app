import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Brand, Spacing } from '@/constants/theme';

type PlaceholderScreenProps = {
  title: string;
  owner: string;
  ticket: string;
};

/** Temporary screen shown until the owner builds the real one. */
export function PlaceholderScreen({ title, owner, ticket }: PlaceholderScreenProps) {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ThemedText style={styles.brand}>NutriQ</ThemedText>
        </View>
        <ThemedText type="title">{title}</ThemedText>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold">Coming soon</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {ticket} · Owner: {owner}
          </ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    gap: Spacing.three,
  },
  header: { paddingTop: Spacing.two },
  brand: { color: Brand.primary, fontWeight: '700', fontSize: 18 },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});
