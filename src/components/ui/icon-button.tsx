import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { Brand, Radius } from '@/constants/theme';

type IconButtonProps = {
  icon: LucideIcon;
  onPress: () => void;
  /** Read aloud by screen readers, e.g. "Close". */
  accessibilityLabel: string;
  /** Width and height of the button. Defaults to 40. */
  size?: number;
};

/** Small green rounded-square button with one icon (close, back, add, calendar). */
export function IconButton({ icon: Icon, onPress, accessibilityLabel, size = 40 }: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      style={({ pressed }) => [styles.button, { width: size, height: size }, pressed && styles.pressed]}>
      <Icon size={size * 0.5} color={Brand.onPrimary} strokeWidth={2.25} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Brand.primary,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.75 },
});
