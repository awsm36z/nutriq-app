import type { MaterialIcon, SFSymbolIcon } from 'expo-router/native-tabs';

export type AppTab = {
  /** Route file name in src/app/(tabs) (e.g. "index" for src/app/(tabs)/index.tsx). */
  name: string;
  /** URL path, used by the web tab bar. */
  href: '/' | '/biometrics' | '/insights';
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
  {
    name: 'biometrics',
    href: '/biometrics',
    label: 'Biometrics',
    sf: { default: 'heart.text.square', selected: 'heart.text.square.fill' },
    md: 'monitor_heart',
  },
  { name: 'insights', href: '/insights', label: 'Insights', sf: 'chart.bar', md: 'bar_chart' },
];
