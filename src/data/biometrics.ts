import { Footprints, HeartPulse, Moon, Ruler, type LucideIcon } from 'lucide-react-native';

/** One health number shown on the Biometrics screen. */
export type BiometricStat = {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
};

/** A short finding that links a health trend to the user's supplement routine. */
export type RoutineInsight = {
  id: string;
  text: string;
  icon: LucideIcon;
};

/**
 * Placeholder Apple Health data for the hi-fi prototype.
 * A real build would read these from HealthKit after the user connects.
 */
export const TODAY_STATS: BiometricStat[] = [
  { id: 'heart-rate', label: 'Heart rate', value: '58 bpm', icon: HeartPulse },
  { id: 'sleep', label: 'Sleep', value: '7h 20m', icon: Moon },
  { id: 'steps', label: 'Steps', value: '8,432', icon: Footprints },
  { id: 'weight', label: 'Weight', value: '72 kg', icon: Ruler },
];

export const ROUTINE_INSIGHTS: RoutineInsight[] = [
  { id: 'sleep-magnesium', text: 'Sleep is up 25 min since you started Magnesium.', icon: Moon },
  { id: 'resting-hr', text: 'Resting heart rate is down 3 bpm this month.', icon: HeartPulse },
];
