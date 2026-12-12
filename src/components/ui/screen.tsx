import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing, WebTopBarInset } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenProps = {
  children: ReactNode;
  /** Pinned to the bottom above the tab bar, e.g. a primary button. */
  footer?: ReactNode;
};

/**
 * Standard page layout: safe-area padding, side margins, scrolling content
 * and an optional footer that stays above the tab bar.
 */
export function Screen({ children, footer }: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const bottomSpace = BottomTabInset + Spacing.three;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top + WebTopBarInset }]}>
      <ScrollView
        contentContainerStyle={[styles.content, !footer && { paddingBottom: bottomSpace }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        {children}
      </ScrollView>
      {footer ? (
        <View style={[styles.footer, { paddingBottom: bottomSpace, borderTopColor: theme.border }]}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.four,
  },
  footer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
