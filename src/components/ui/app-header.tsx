import { Sprout } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type AppHeaderProps = {
  /** Initials shown in the profile circle on the right. */
  initials?: string;
};

/** Top bar on the main tabs: NutriQ logo on the left, profile initials on the right. */
export function AppHeader({ initials = 'AL' }: AppHeaderProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <Sprout size={24} color={Brand.primary} />
        <Text style={[styles.brandText, { color: Brand.primary }]}>NutriQ</Text>
      </View>
      <View style={[styles.avatar, { backgroundColor: theme.backgroundElement }]}>
        <Text style={[styles.initials, { color: theme.text }]}>{initials}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brandText: { fontSize: 20, fontWeight: '700' },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { fontSize: 14, fontWeight: '600' },
});
