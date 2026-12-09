import { Minus, Plus } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { IconButton } from './icon-button';

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** How much each tap adds or removes. Defaults to 1. */
  step?: number;
  /** Turns the number into display text, e.g. 2 → "2 servings". */
  format?: (value: number) => string;
};

/** − value + control. Used for dose amount and dose time. */
export function Stepper({
  value,
  onChange,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  format = String,
}: StepperProps) {
  const theme = useTheme();
  const decrease = () => onChange(Math.max(min, value - step));
  const increase = () => onChange(Math.min(max, value + step));

  return (
    <View style={[styles.row, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <IconButton icon={Minus} onPress={decrease} accessibilityLabel="Decrease" size={36} />
      <ThemedText style={styles.value} accessibilityLiveRegion="polite">
        {format(value)}
      </ThemedText>
      <IconButton icon={Plus} onPress={increase} accessibilityLabel="Increase" size={36} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
  },
  value: { fontWeight: '600', fontVariant: ['tabular-nums'] },
});
