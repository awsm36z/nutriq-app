import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type SectionHeaderProps = {
  title: string;
  /** Small gray text on the right, e.g. "500 mg each" or "Weekdays". */
  detail?: string;
};

/** Bold section label with optional detail text on the right. */
export function SectionHeader({ title, detail }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <ThemedText style={styles.title}>{title}</ThemedText>
      {detail ? (
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1} style={styles.detail}>
          {detail}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 18, fontWeight: '700' },
  detail: { flexShrink: 1, textAlign: 'right' },
});
