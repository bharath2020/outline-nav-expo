import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { PlatformColor, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';

import { spaces, type SpaceId } from '@/data/spaces';

import { ICON_ROW_INSET, Row, Section } from './grouped-list';

type ItemListProps = {
  spaceId: SpaceId;
  /** Sections below the items. */
  children?: ReactNode;
};

/** The content of one tab: the top-level items of a space. */
export function ItemList({ spaceId, children }: ItemListProps) {
  const space = spaces[spaceId];
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.list}>
      {/* A `ScrollView` keeps its content clear of bars above and below, but not of the tab sidebar. */}
      <SafeAreaView edges={{ left: true, right: true }}>
        <View style={styles.content}>
          <Section
            title={`${space.title} (${space.key})`}
            prominent
            separatorInset={ICON_ROW_INSET}
          >
            {space.items.map((item) => (
              <Row
                key={item.id}
                icon={item.symbol}
                title={item.title}
                subtitle={item.subtitle}
                onPress={() =>
                  router.push({ pathname: '/outline', params: { space: spaceId, item: item.id } })
                }
              />
            ))}
          </Section>
          {children}
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: PlatformColor('systemGroupedBackground') },
  content: { gap: 32, padding: 20 },
});
