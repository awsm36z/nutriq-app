import type { TimeOfDay } from '@/types/supplement';

/** Default dose time for each slot, in minutes after midnight. */
export const DEFAULT_TIMES: Record<TimeOfDay, number> = {
  morning: 8 * 60,
  midday: 12 * 60,
  evening: 21 * 60,
};

export const WEEKDAYS = [1, 2, 3, 4, 5];
export const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];

/** 480 → "8:00 AM" */
export function formatTime(minutes: number): string {
  const hours24 = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours24 < 12 ? 'AM' : 'PM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${mins.toString().padStart(2, '0')} ${period}`;
}

/** Text shown next to "Repeat", e.g. "Weekdays", "Every day" or "3 days a week". */
export function getRepeatLabel(days: number[]): string {
  const sorted = [...days].sort().join();
  if (sorted === EVERY_DAY.join()) return 'Every day';
  if (sorted === WEEKDAYS.join()) return 'Weekdays';
  if (days.length === 0) return 'No days selected';
  return `${days.length} ${days.length === 1 ? 'day' : 'days'} a week`;
}

/** Today's date plus `offset` days. */
export function addDays(offset: number, from = new Date()): Date {
  const date = new Date(from);
  date.setDate(date.getDate() + offset);
  return date;
}

/** Date → "2026-12-09" (local time). */
export function toISODate(date: Date): string {
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Date → "Dec 9" */
export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
