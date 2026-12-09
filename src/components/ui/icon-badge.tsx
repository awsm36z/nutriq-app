import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';

type IconBadgeProps = {
  icon: LucideIcon;
  /** Width and height of the badge. Defaults to 40. */
  size?: number;
};

/** Beige rounded square holding an icon. Sits next to supplements, tips and stats. */
export function IconBadge({ icon: Icon, size = 40 }: IconBadgeProps) {
  return (
    <View style={[styles.badge, { width: size, height: size }]}>
      <Icon size={size * 0.5} color={Brand.onAccent} strokeWidth={2} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: Brand.accent,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
