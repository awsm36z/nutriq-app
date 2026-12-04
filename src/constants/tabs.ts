import type { MaterialIcon, SFSymbolIcon } from 'expo-router/native-tabs';

export type AppTab = {
  /** Route file name in src/app (e.g. "index" for src/app/index.tsx). */
  name: string;
  /** URL path, used by the web tab bar. */
  href: '/' | '/add' | '/biometrics' | '/insights';
  label: string;
  /** iOS SF Symbol name. */
  sf: SFSymbolIcon['sf'];
  /** Android Material Symbol name. */
  md: MaterialIcon['md'];
};

/**
 * Single source of truth for the bottom tab bar.
 * Add, remove or reorder tabs here; both the native and web tab bars read from this list.
 */
export const APP_TABS: AppTab[] = [
  { name: 'index', href: '/', label: 'Today', sf: 'checklist', md: 'checklist' },
  // Temporary: supplement-adding flow (SCRUM-14). Moves behind the Today screen's button later.
  {
    name: 'add',
    href: '/add',
    label: 'Add',
    sf: { default: 'plus.circle', selected: 'plus.circle.fill' },
    md: 'add_circle',
  },
  {
    name: 'biometrics',
    href: '/biometrics',
    label: 'Biometrics',
    sf: { default: 'heart.text.square', selected: 'heart.text.square.fill' },
    md: 'monitor_heart',
  },
  { name: 'insights', href: '/insights', label: 'Insights', sf: 'chart.bar', md: 'bar_chart' },
];
