import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

import { Card } from './card';
import { IconBadge } from './icon-badge';

type IconTextCardProps = {
  icon: LucideIcon;
  text: string;
};

/** Card with an icon on the left and a sentence that can wrap, e.g. a routine insight or tip. */
export function IconTextCard({ icon, text }: IconTextCardProps) {
  return (
    <Card style={styles.card}>
      <IconBadge icon={icon} size={44} />
      <ThemedText style={styles.text}>{text}</ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  text: { flex: 1 },
});
