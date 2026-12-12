import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Brand, Spacing } from '@/constants/theme';

import { Card } from './card';
import { IconBadge } from './icon-badge';

type StatTileProps = {
  icon: LucideIcon;
  value: string;
  label: string;
};

/** Card with an icon, a big number and a label, e.g. "58 bpm / Heart rate". Use two per row. */
export function StatTile({ icon, value, label }: StatTileProps) {
  return (
    <Card style={styles.tile}>
      <IconBadge icon={icon} size={44} />
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <ThemedText style={styles.label}>{label}</ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1, gap: Spacing.two },
  value: { fontSize: 26, fontWeight: '700', color: Brand.primary, marginTop: Spacing.one },
  label: { fontWeight: '600' },
});
