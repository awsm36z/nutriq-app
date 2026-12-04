import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';

import { APP_TABS } from '@/constants/tabs';
import { Brand, Colors } from '@/constants/theme';

/** Bottom tab bar for iOS and Android. Tabs are defined in constants/tabs.ts. */
export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      tintColor={Brand.primary}
      labelStyle={{ selected: { color: Brand.primary } }}>
      {APP_TABS.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Label>{tab.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
