import { router } from 'expo-router';
import { Plus, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { SupplementIcon } from '@/components/supplements/supplement-icon';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { ChipGroup } from '@/components/ui/chip-group';
import { IconButton } from '@/components/ui/icon-button';
import { ListRow } from '@/components/ui/list-row';
import { Screen } from '@/components/ui/screen';
import { ScreenTitle } from '@/components/ui/screen-title';
import { SearchBar } from '@/components/ui/search-bar';
import { SectionHeader } from '@/components/ui/section-header';
import { Spacing } from '@/constants/theme';
import {
  getDoseLabel,
  getSupplementFilter,
  matchesSearch,
  SUPPLEMENT_FILTERS,
  SUPPLEMENTS,
} from '@/data/supplements';
import type { SupplementFilter } from '@/types/supplement';

/** Figma: "Add supplement – Pick". Search or filter, then tap a supplement to schedule it. */
export default function PickSupplementScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SupplementFilter>('all');

  const results = useMemo(
    () =>
      SUPPLEMENTS.filter(
        (supplement) =>
          (filter === 'all' || getSupplementFilter(supplement) === filter) &&
          matchesSearch(supplement, query)
      ),
    [query, filter]
  );

  const close = () => (router.canGoBack() ? router.back() : router.navigate('/'));

  const openSchedule = (id: string) => router.push({ pathname: '/add/[id]', params: { id } });

  // TODO(SCRUM-14, next sprint): open the Scan Barcode screen.
  const scanBottle = () => Alert.alert('Coming soon', 'Barcode scanning arrives in the next sprint.');

  return (
    <Screen footer={<Button label="Scan the bottle instead" onPress={scanBottle} />}>
      <IconButton icon={X} onPress={close} accessibilityLabel="Close" />
      <ScreenTitle title="Add a supplement" />

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search name or brand" />
      <ChipGroup layout="scroll" options={SUPPLEMENT_FILTERS} value={filter} onChange={setFilter} />

      <View style={styles.section}>
        <SectionHeader title={query ? 'Results' : 'Popular'} detail={`${results.length} supplements`} />
        {results.map((supplement) => (
          <ListRow
            key={supplement.id}
            title={supplement.name}
            subtitle={getDoseLabel(supplement)}
            leading={<SupplementIcon supplement={supplement} />}
            trailing={
              <IconButton
                icon={Plus}
                size={32}
                onPress={() => openSchedule(supplement.id)}
                accessibilityLabel={`Add ${supplement.name}`}
              />
            }
            onPress={() => openSchedule(supplement.id)}
          />
        ))}
        {results.length === 0 ? (
          <ThemedText themeColor="textSecondary">No supplements match “{query}”.</ThemedText>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.two },
});
