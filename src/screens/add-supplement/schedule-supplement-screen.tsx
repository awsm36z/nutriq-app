import { router, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SupplementIcon } from '@/components/supplements/supplement-icon';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { ChipGroup, type ChipOption } from '@/components/ui/chip-group';
import { DayPicker } from '@/components/ui/day-picker';
import { IconButton } from '@/components/ui/icon-button';
import { Screen } from '@/components/ui/screen';
import { ScreenTitle } from '@/components/ui/screen-title';
import { SectionHeader } from '@/components/ui/section-header';
import { Stepper } from '@/components/ui/stepper';
import { Spacing } from '@/constants/theme';
import { getDoseLabel, getSupplementById } from '@/data/supplements';
import { useRoutineStore } from '@/store/routine-store';
import type { TimeOfDay } from '@/types/supplement';
import {
  addDays,
  DEFAULT_TIMES,
  formatShortDate,
  formatTime,
  getRepeatLabel,
  toISODate,
  WEEKDAYS,
} from '@/utils/schedule';

type StartOption = 'today' | 'tomorrow' | 'pick';

const TIME_OPTIONS: ChipOption<TimeOfDay>[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'midday', label: 'Midday' },
  { value: 'evening', label: 'Evening' },
];

const START_OPTIONS: ChipOption<StartOption>[] = [
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'pick', label: 'Pick date', disabled: true }, // TODO: date picker
];

const MINUTES_IN_DAY = 24 * 60;
const TIME_STEP_MINUTES = 15;

const formatServings = (count: number) => `${count} ${count === 1 ? 'serving' : 'servings'}`;

/** Figma: "Add supplement – Schedule". Choose dose, time, repeat days and start date. */
export default function ScheduleSupplementScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const supplement = getSupplementById(id);
  const addToRoutine = useRoutineStore((state) => state.addItem);

  const [servings, setServings] = useState(1);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('morning');
  const [timeMinutes, setTimeMinutes] = useState(DEFAULT_TIMES.morning);
  const [days, setDays] = useState<number[]>(WEEKDAYS);
  const [start, setStart] = useState<StartOption>('today');

  const startDate = addDays(start === 'tomorrow' ? 1 : 0);

  if (!supplement) {
    return (
      <Screen>
        <IconButton icon={ChevronLeft} onPress={router.back} accessibilityLabel="Back" />
        <ThemedText>We couldn’t find that supplement.</ThemedText>
      </Screen>
    );
  }

  const changeTimeOfDay = (slot: TimeOfDay) => {
    setTimeOfDay(slot);
    setTimeMinutes(DEFAULT_TIMES[slot]);
  };

  const save = () => {
    addToRoutine({
      supplementId: supplement.id,
      name: supplement.name,
      servings,
      timeOfDay,
      timeMinutes,
      days,
      startDate: toISODate(startDate),
    });
    router.dismissAll();
    router.navigate('/');
  };

  return (
    <Screen footer={<Button label="Add to routine" onPress={save} disabled={days.length === 0} />}>
      <IconButton icon={ChevronLeft} onPress={router.back} accessibilityLabel="Back" />
      <View style={styles.titleRow}>
        <SupplementIcon supplement={supplement} size={44} />
        <View style={styles.title}>
          <ScreenTitle title={supplement.name} />
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Dose" detail={getDoseLabel(supplement)} />
        <Stepper value={servings} onChange={setServings} min={1} max={10} format={formatServings} />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Time" detail={formatTime(timeMinutes)} />
        <ChipGroup options={TIME_OPTIONS} value={timeOfDay} onChange={changeTimeOfDay} />
        <Stepper
          value={timeMinutes}
          onChange={setTimeMinutes}
          min={0}
          max={MINUTES_IN_DAY - TIME_STEP_MINUTES}
          step={TIME_STEP_MINUTES}
          format={formatTime}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Repeat" detail={getRepeatLabel(days)} />
        <DayPicker selected={days} onChange={setDays} />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Starts" detail={formatShortDate(startDate)} />
        <ChipGroup options={START_OPTIONS} value={start} onChange={setStart} />
      </View>

      <ThemedText type="small" themeColor="textSecondary">
        General reference only. Check with a doctor or pharmacist before starting a new supplement.
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  title: { flex: 1 },
  section: { gap: Spacing.two },
});
