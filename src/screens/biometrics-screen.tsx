import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ConnectHealthCard } from '@/components/biometrics/connect-health-card';
import { ThemedText } from '@/components/themed-text';
import { AppHeader } from '@/components/ui/app-header';
import { Button } from '@/components/ui/button';
import { IconTextCard } from '@/components/ui/icon-text-card';
import { Screen } from '@/components/ui/screen';
import { ScreenTitle } from '@/components/ui/screen-title';
import { SectionHeader } from '@/components/ui/section-header';
import { StatTile } from '@/components/ui/stat-tile';
import { Spacing } from '@/constants/theme';
import { ROUTINE_INSIGHTS, TODAY_STATS, type BiometricStat } from '@/data/biometrics';
import { useHealthStore } from '@/store/health-store';

/** Figma: "Biometrics" (connected) and "Apple Health Disconnected". Owner: Curtis, SCRUM-11. */
export default function BiometricsScreen() {
  const isConnected = useHealthStore((state) => state.isConnected);
  const connect = useHealthStore((state) => state.connect);

  if (!isConnected) {
    return (
      <Screen
        footer={
          <View style={styles.footer}>
            <Button label="Continue" onPress={connect} />
            <Button label="Maybe later" variant="text" onPress={() => router.navigate('/')} />
          </View>
        }>
        <AppHeader />
        <ScreenTitle title="Biometrics" />
        <ConnectHealthCard />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader />
      <ScreenTitle title="Biometrics" />

      <View style={styles.section}>
        <SectionHeader title="Today" detail="From Apple Health" />
        <StatGrid stats={TODAY_STATS} />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Linked to your routine" />
        {ROUTINE_INSIGHTS.map((insight) => (
          <IconTextCard key={insight.id} icon={insight.icon} text={insight.text} />
        ))}
      </View>

      <ThemedText type="small" themeColor="textSecondary">
        Sample data for the prototype.
      </ThemedText>
    </Screen>
  );
}

/** Lays stat tiles out two per row. */
function StatGrid({ stats }: { stats: BiometricStat[] }) {
  const rows: BiometricStat[][] = [];
  for (let i = 0; i < stats.length; i += 2) rows.push(stats.slice(i, i + 2));

  return (
    <View style={styles.grid}>
      {rows.map((row) => (
        <View key={row[0].id} style={styles.gridRow}>
          {row.map((stat) => (
            <StatTile key={stat.id} icon={stat.icon} value={stat.value} label={stat.label} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.three },
  grid: { gap: Spacing.three },
  gridRow: { flexDirection: 'row', gap: Spacing.three },
  footer: { gap: Spacing.one },
});
