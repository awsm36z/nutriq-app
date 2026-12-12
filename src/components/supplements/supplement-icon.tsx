import {
  Droplets,
  Dumbbell,
  Fish,
  Gem,
  Leaf,
  Moon,
  Pill,
  Sun,
  Wheat,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';

import { IconBadge } from '@/components/ui/icon-badge';
import { getSupplementFilter } from '@/data/supplements';
import type { Supplement } from '@/types/supplement';

/** Icons for specific supplements; everything else falls back to its category icon. */
const ICON_BY_ID: Record<string, LucideIcon> = {
  melatonin: Moon,
  'omega-3-fish-oil': Fish,
  caffeine: Zap,
  'electrolyte-mix': Droplets,
  'psyllium-husk': Wheat,
  ashwagandha: Leaf,
  probiotic: Leaf,
};

const ICON_BY_FILTER: Record<ReturnType<typeof getSupplementFilter>, LucideIcon> = {
  vitamins: Sun,
  minerals: Gem,
  fitness: Dumbbell,
  other: Pill,
};

export function getSupplementIcon(supplement: Supplement): LucideIcon {
  return ICON_BY_ID[supplement.id] ?? ICON_BY_FILTER[getSupplementFilter(supplement)];
}

/** IconBadge showing the right icon for a supplement. */
export function SupplementIcon({ supplement, size }: { supplement: Supplement; size?: number }) {
  return <IconBadge icon={getSupplementIcon(supplement)} size={size} />;
}
