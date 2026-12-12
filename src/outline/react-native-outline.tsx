import { PlatformColor, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import type { Item } from '@/data/items';

import type { OutlineState } from './outline-state';

type ReactNativeOutlineProps = {
  items: Item[];
  state: OutlineState;
  /** Whether long titles widen the content and scroll sideways. Otherwise they are cut off. */
  scrollsSideways: boolean;
};

/** The outline as React Native views. */
export function ReactNativeOutline({ items, state, scrollsSideways }: ReactNativeOutlineProps) {
  const branches = items.map((item) => (
    <Branch key={item.id} item={item} depth={0} state={state} cutsTitles={!scrollsSideways} />
  ));

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.outline}>
      {scrollsSideways ? (
        // Its content is as wide as the widest row, and at least as wide as the column.
        <ScrollView
          horizontal
          alwaysBounceHorizontal={false}
          contentContainerStyle={styles.wideRows}
        >
          {branches}
        </ScrollView>
      ) : (
        <View style={styles.rows}>{branches}</View>
      )}
    </ScrollView>
  );
}

type BranchProps = { item: Item; depth: number; state: OutlineState; cutsTitles: boolean };

/** An item's row, followed by its children's rows while it is expanded. */
function Branch({ item, depth, state, cutsTitles }: BranchProps) {
  const isSelected = state.selection === item.id;
  const isExpanded = state.expanded.has(item.id);
  const toggle = () => state.setExpanded(item.id, !isExpanded);
  const textColor = isSelected ? 'white' : PlatformColor('label');

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={item.title}
        accessibilityState={{
          selected: isSelected,
          expanded: item.children ? isExpanded : undefined,
        }}
        accessibilityActions={
          item.children && [{ name: 'toggle', label: isExpanded ? 'Collapse' : 'Expand' }]
        }
        onAccessibilityAction={toggle}
        onPress={() => state.select(item.id)}
        style={[styles.row, { paddingLeft: depth * INDENTATION }, isSelected && styles.selectedRow]}
      >
        {item.children ? (
          <Pressable testID={`Toggle ${item.title}`} onPress={toggle} style={styles.chevron}>
            <View style={isExpanded && styles.expandedChevron}>
              <Icon name="chevron.right" size={14} weight="bold" color={textColor} />
            </View>
          </Pressable>
        ) : (
          <View style={styles.chevron} />
        )}
        <Icon name={item.symbol} color={isSelected ? 'white' : undefined} />
        <Text
          numberOfLines={1}
          style={[styles.title, cutsTitles && styles.cutTitle, { color: textColor }]}
        >
          {item.title}
        </Text>
      </Pressable>
      {isExpanded &&
        item.children?.map((child) => (
          <Branch
            key={child.id}
            item={child}
            depth={depth + 1}
            state={state}
            cutsTitles={cutsTitles}
          />
        ))}
    </>
  );
}

// Sizes that match the stock sidebar list.
const INDENTATION = 20;

const styles = StyleSheet.create({
  outline: { flex: 1 },
  rows: { paddingHorizontal: 16 },
  wideRows: { flexDirection: 'column', minWidth: '100%', paddingHorizontal: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    paddingRight: 16,
    borderRadius: 26,
  },
  selectedRow: { backgroundColor: PlatformColor('systemBlue') },
  chevron: { width: 32, height: 52, alignItems: 'center', justifyContent: 'center' },
  expandedChevron: { transform: [{ rotate: '90deg' }] },
  title: { marginLeft: 8, fontSize: 17 },
  cutTitle: { flexShrink: 1 },
});
