import { useEffect, useRef } from 'react';
import {
  PlatformColor,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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

  const { scrollView, onScroll, onLayout } = useVisibleRow(
    visibleIds(items, state.expanded).indexOf(state.selection) * ROW_HEIGHT,
    state.selection,
  );

  return (
    <ScrollView
      ref={scrollView}
      onScroll={onScroll}
      onLayout={onLayout}
      contentInsetAdjustmentBehavior="automatic"
      // Without this, `scrollTo` can't reach the top, because it ignores the toolbar's inset.
      scrollToOverflowEnabled
      style={styles.outline}
    >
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

/** The ids of the rows on screen, from top to bottom. */
function visibleIds(items: Item[], expanded: ReadonlySet<string>): string[] {
  return items.flatMap((item) => [
    item.id,
    ...(item.children && expanded.has(item.id) ? visibleIds(item.children, expanded) : []),
  ]);
}

/** Scrolls to the selected row when another page is opened and its row is out of view. */
function useVisibleRow(rowTop: number, selection: string) {
  const scrollView = useRef<ScrollViewInstance>(null);
  const insets = useSafeAreaInsets();
  const offset = useRef<number>(undefined);
  const height = useRef(0);

  useEffect(() => {
    const top = (offset.current ?? -insets.top) + insets.top;
    const bottom = (offset.current ?? -insets.top) + height.current - insets.bottom;
    const rowBottom = rowTop + ROW_HEIGHT;
    if (rowTop < 0 || height.current === 0) return;
    if (rowTop < top) scrollView.current?.scrollTo({ y: rowTop - insets.top });
    else if (rowBottom > bottom)
      scrollView.current?.scrollTo({ y: rowBottom - height.current + insets.bottom });
    // Opening a folder also moves the row, but must not scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selection]);

  return {
    scrollView,
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      offset.current = event.nativeEvent.contentOffset.y;
    },
    onLayout: (event: LayoutChangeEvent) => {
      height.current = event.nativeEvent.layout.height;
    },
  };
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
        onPress={() => state.open(item.id)}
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
const ROW_HEIGHT = 52;

const styles = StyleSheet.create({
  outline: { flex: 1 },
  rows: { paddingHorizontal: 16 },
  wideRows: { flexGrow: 1, flexDirection: 'column', paddingHorizontal: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: ROW_HEIGHT,
    paddingRight: 16,
    borderRadius: 26,
  },
  selectedRow: { backgroundColor: PlatformColor('systemBlue') },
  chevron: { width: 32, height: ROW_HEIGHT, alignItems: 'center', justifyContent: 'center' },
  expandedChevron: { transform: [{ rotate: '90deg' }] },
  title: { marginLeft: 8, fontSize: 17 },
  cutTitle: { flexShrink: 1 },
});
