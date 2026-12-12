import { HeartPulse, ShieldCheck } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { Brand, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Figma: "Apple Health Disconnected". Explains why to connect Apple Health. */
export function ConnectHealthCard() {
  const theme = useTheme();

  return (
    <Card style={styles.card}>
      <View style={[styles.iconCircle, { backgroundColor: theme.backgroundElement }]}>
        <HeartPulse size={40} color={Brand.primary} />
      </View>
      <ThemedText style={styles.title}>Connect Apple Health</ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.body}>
        View your health metrics alongside your supplement routine by connecting Apple Health.
      </ThemedText>
      <View style={styles.privacy}>
        <ShieldCheck size={16} color={theme.textSecondary} />
        <ThemedText type="small" themeColor="textSecondary">
          You choose which data to share
        </ThemedText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.five },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  body: { textAlign: 'center' },
  privacy: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
});
