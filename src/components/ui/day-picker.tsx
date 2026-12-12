import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Day letters starting Sunday, matching JavaScript's Date.getDay() (0 = Sunday). */
export const DAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

type DayPickerProps = {
  /** Selected days, 0 = Sunday … 6 = Saturday. */
  selected: number[];
  onChange: (days: number[]) => void;
};

/** Row of S M T W T F S circles. Tap a day to turn it on or off. */
export function DayPicker({ selected, onChange }: DayPickerProps) {
  const theme = useTheme();

  const toggle = (day: number) =>
    onChange(selected.includes(day) ? selected.filter((d) => d !== day) : [...selected, day]);

  return (
    <View style={styles.row}>
      {DAY_LETTERS.map((letter, day) => {
        const isOn = selected.includes(day);
        return (
          <Pressable
            key={day}
            onPress={() => toggle(day)}
            accessibilityRole="checkbox"
            accessibilityLabel={DAY_NAMES[day]}
            accessibilityState={{ checked: isOn }}
            style={[
              styles.day,
              isOn
                ? { backgroundColor: Brand.primary, borderColor: Brand.primary }
                : { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <Text style={[styles.letter, { color: isOn ? Brand.onPrimary : theme.text }]}>{letter}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.one },
  day: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: { fontSize: 14, fontWeight: '600' },
});
