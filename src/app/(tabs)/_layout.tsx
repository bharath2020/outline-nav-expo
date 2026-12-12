import { NativeTabs } from 'expo-router/native-tabs';

import { spaces } from '@/data/spaces';

/** The route name of each space. The first tab is the app's initial route. */
const tabs = [
  { route: 'index', space: spaces.engineering },
  { route: 'product', space: spaces.product },
  { route: 'design', space: spaces.design },
  { route: 'handbook', space: spaces.handbook },
];

export default function TabsLayout() {
  return (
    <NativeTabs sidebarAdaptable>
      {tabs.map(({ route, space }) => (
        <NativeTabs.Trigger key={route} name={route}>
          <NativeTabs.Trigger.Icon sf={space.symbol} />
          <NativeTabs.Trigger.Label>{space.title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
