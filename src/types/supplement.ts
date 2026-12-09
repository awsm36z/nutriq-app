/** One dosage recommendation from the supplement reference database. */
export type DosageGuidance = {
  label: string;
  amount: string | null;
  unit: string | null;
  frequency: string | null;
  timing: string | null;
  caveat: string | null;
};

/** A supplement as stored in src/data/supplements.json (only the fields the app uses). */
export type Supplement = {
  id: string;
  name: string;
  category: string;
  aliases: string[];
  description: string;
  dosage_guidance: DosageGuidance[];
  contraindications_and_cautions: string[];
  interactions: string[];
};

/** Filter chips on the Add supplement screen. */
export type SupplementFilter = 'all' | 'vitamins' | 'minerals' | 'fitness' | 'other';

/** The three time-of-day slots a dose can be scheduled in. */
export type TimeOfDay = 'morning' | 'midday' | 'evening';

/** A supplement the user has added to their routine. */
export type RoutineItem = {
  id: string;
  supplementId: string;
  name: string;
  /** Number of servings per dose (e.g. 2 capsules). */
  servings: number;
  timeOfDay: TimeOfDay;
  /** Minutes after midnight, e.g. 480 = 8:00 AM. */
  timeMinutes: number;
  /** Days of the week the dose repeats on: 0 = Sunday … 6 = Saturday. */
  days: number[];
  /** First day of the routine, as YYYY-MM-DD. */
  startDate: string;
};
