/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    // NutriQ palette from the Figma (matches the Today and Insights screens).
    text: '#212923',
    background: '#F8F7F2',
    backgroundElement: '#E7EDDF',
    backgroundSelected: '#DCE5D2',
    textSecondary: '#758075',
    surface: '#FFFDF8',
    border: '#E8E4DB',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
    surface: '#17191B',
    border: '#2E3135',
  },
} as const;

/** NutriQ brand colors (from the Figma prototype). */
export const Brand = {
  /** Main green: buttons, selected chips, active tab. */
  primary: '#2F5D4E',
  /** Text and icons placed on top of `primary`. */
  onPrimary: '#FFFFFF',
  /** Soft beige behind supplement icons. */
  accent: '#F3EBD6',
  /** Icon color on top of `accent`. */
  onAccent: '#7A5C2E',
} as const;

/** Space the floating web tab bar takes at the top of the page (native tab bar is at the bottom). */
export const WebTopBarInset = Platform.OS === 'web' ? 72 : 0;

/** Corner radius sizes, shared by cards, buttons and chips. */
export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
