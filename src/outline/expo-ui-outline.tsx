import { Button, DisclosureGroup, Label, List } from '@expo/ui/swift-ui';
import {
  accessibilityAddTraits,
  buttonStyle,
  contentShape,
  frame,
  id,
  lineLimit,
  listStyle,
  shapes,
} from '@expo/ui/swift-ui/modifiers';

import type { Item } from '@/data/items';
import { useSplitView } from '@/split/split-view-context';

import { keepRowVisible, rowSelection } from '../../modules/split-view-modifiers';

import type { OutlineState } from './outline-state';

type ExpoUIOutlineProps = { items: Item[]; state: OutlineState };

/**
 * The outline as a SwiftUI `List` in the sidebar style.
 *
 * The list doesn't use its own `selection`: in a split view, SwiftUI empties the detail's stack
 * when that changes, so the list could not follow the page on top of the stack.
 */
export function ExpoUIOutline({ items, state }: ExpoUIOutlineProps) {
  return (
    <List modifiers={[listStyle('sidebar'), keepRowVisible(state.selection)]}>
      {items.map((item) => (
        <Branch key={item.id} item={item} state={state} />
      ))}
    </List>
  );
}

function Branch({ item, state }: { item: Item; state: OutlineState }) {
  const { isCompact } = useSplitView();
  const isSelected = state.selection === item.id;
  const selection = rowSelection(isSelected, isCompact);
  const row = (
    <Button
      onPress={() => state.open(item.id)}
      modifiers={[
        buttonStyle('plain'),
        selection,
        // A list can't scroll to an id inside a group's label, so a folder's id is on its group.
        ...(item.children ? [] : [id(item.id)]),
        ...(isSelected ? [accessibilityAddTraits(['isSelected'])] : []),
      ]}
    >
      <Label
        title={item.title}
        systemImage={item.symbol}
        modifiers={[
          lineLimit(1),
          frame({ maxWidth: Infinity, alignment: 'leading' }),
          contentShape(shapes.rectangle()),
        ]}
      />
    </Button>
  );
  if (!item.children) return row;
  return (
    <DisclosureGroup
      isExpanded={state.expanded.has(item.id)}
      onIsExpandedChange={(isExpanded) => state.setExpanded(item.id, isExpanded)}
      modifiers={[id(item.id), selection]}
    >
      <DisclosureGroup.Label>{row}</DisclosureGroup.Label>
      {item.children.map((child) => (
        <Branch key={child.id} item={child} state={state} />
      ))}
    </DisclosureGroup>
  );
}
