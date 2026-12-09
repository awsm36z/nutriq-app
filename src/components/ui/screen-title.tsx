import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type ScreenTitleProps = {
  title: string;
  subtitle?: string;
};

/** Large page title with optional gray subtitle, e.g. "Insights" or "Add a supplement". */
export function ScreenTitle({ title, subtitle }: ScreenTitleProps) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.title} accessibilityRole="header">
        {title}
      </ThemedText>
      {subtitle ? (
        <ThemedText type="small" themeColor="textSecondary">
          {subtitle}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4 },
  title: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
});
