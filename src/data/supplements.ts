import type { Supplement, SupplementFilter } from '@/types/supplement';

import database from './supplements.json';

/** Every supplement in the reference database. */
export const SUPPLEMENTS = database.supplements as unknown as Supplement[];

/** Filter chips shown on the Add supplement screen, in display order. */
export const SUPPLEMENT_FILTERS: { value: SupplementFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'vitamins', label: 'Vitamins' },
  { value: 'minerals', label: 'Minerals' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'other', label: 'Other' },
];

const FITNESS_CATEGORIES = ['sports nutrition', 'protein', 'amino acid'];

export function getSupplementById(id: string): Supplement | undefined {
  return SUPPLEMENTS.find((supplement) => supplement.id === id);
}

/** Which filter chip a supplement belongs to, based on its database category. */
export function getSupplementFilter(supplement: Supplement): Exclude<SupplementFilter, 'all'> {
  const category = supplement.category.toLowerCase();
  if (category.startsWith('vitamin')) return 'vitamins';
  if (category.startsWith('mineral')) return 'minerals';
  if (FITNESS_CATEGORIES.some((fitness) => category.includes(fitness))) return 'fitness';
  return 'other';
}

/** True when the search text matches the supplement's name or one of its aliases. */
export function matchesSearch(supplement: Supplement, query: string): boolean {
  const text = query.trim().toLowerCase();
  if (!text) return true;
  return [supplement.name, ...supplement.aliases].some((name) => name.toLowerCase().includes(text));
}

/** Short dose text for the UI, e.g. "3-5 g per day", from the first dosage guideline. */
export function getDoseLabel(supplement: Supplement): string {
  const guidance = supplement.dosage_guidance[0];
  if (!guidance?.amount || !guidance.unit) return 'Follow product label';
  return `${guidance.amount} ${guidance.unit}`;
}
