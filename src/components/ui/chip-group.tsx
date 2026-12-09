import { ScrollView, StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

import { Chip } from './chip';

export type ChipOption<T extends string> = {
  value: T;
  label: string;
  disabled?: boolean;
};

type ChipGroupProps<T extends string> = {
  options: ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** "scroll" = one scrollable row (filters). "fill" = chips share the full width (form choices). */
  layout?: 'scroll' | 'fill';
};

/** A row of chips where exactly one is selected, e.g. All / Vitamins / Minerals. */
export function ChipGroup<T extends string>({
  options,
  value,
  onChange,
  layout = 'fill',
}: ChipGroupProps<T>) {
  const chips = options.map((option) => (
    <View key={option.value} style={layout === 'fill' && styles.fillItem}>
      <Chip
        label={option.label}
        selected={option.value === value}
        disabled={option.disabled}
        onPress={() => onChange(option.value)}
      />
    </View>
  ));

  if (layout === 'scroll') {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {chips}
      </ScrollView>
    );
  }
  return <View style={styles.row}>{chips}</View>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.two },
  fillItem: { flex: 1 },
});
