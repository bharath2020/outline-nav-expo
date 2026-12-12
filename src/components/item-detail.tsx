import { PlatformColor, ScrollView, StyleSheet, Text } from 'react-native';

import type { Item } from '@/data/items';

import { ICON_ROW_INSET, Row, Section } from './grouped-list';

type ItemDetailProps = {
  item: Item;
  /** Called with a child's id when its row is pressed. */
  onOpen: (id: string) => void;
};

export function ItemDetail({ item, onOpen }: ItemDetailProps) {
  return (
    <ScrollView
      // A new item starts at the top.
      key={item.id}
      contentInsetAdjustmentBehavior="automatic"
      style={styles.detail}
      contentContainerStyle={styles.content}
    >
      <Text accessibilityRole="header" style={styles.title}>
        {item.title}
      </Text>
      <Section>
        <Row icon={item.symbol} title={item.summary} />
      </Section>
      <Section title="Facts">
        {item.facts.map(([label, value]) => (
          <Row key={label} title={label} value={value} />
        ))}
      </Section>
      {item.children && (
        <Section title="Contains" separatorInset={ICON_ROW_INSET}>
          {item.children.map((child) => (
            <Row
              key={child.id}
              icon={child.symbol}
              title={child.title}
              onPress={() => onOpen(child.id)}
            />
          ))}
        </Section>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  detail: { flex: 1 },
  // The top padding matters on an unfolded iPhone Duo, where no bar or status bar is above it.
  content: { gap: 24, paddingTop: 16, paddingHorizontal: 20, paddingBottom: 20 },
  title: { marginBottom: -12, fontSize: 34, fontWeight: 'bold', color: PlatformColor('label') },
});
