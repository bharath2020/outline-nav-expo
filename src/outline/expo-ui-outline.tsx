import { DisclosureGroup, Label, List } from '@expo/ui/swift-ui';
import { id, lineLimit, listStyle, tag } from '@expo/ui/swift-ui/modifiers';

import type { Item } from '@/data/items';

import { keepRowVisible } from '../../modules/split-view-modifiers';

import type { OutlineState } from './outline-state';

type ExpoUIOutlineProps = { items: Item[]; state: OutlineState };

/** The outline as a SwiftUI `List` in the sidebar style. */
export function ExpoUIOutline({ items, state }: ExpoUIOutlineProps) {
  return (
    <List
      selection={[state.selection]}
      onSelectionChange={([value]) => value !== undefined && state.select(String(value))}
      modifiers={[listStyle('sidebar'), keepRowVisible(state.selection)]}
    >
      {items.map((item) => (
        <Branch key={item.id} item={item} state={state} />
      ))}
    </List>
  );
}

function Branch({ item, state }: { item: Item; state: OutlineState }) {
  const label = (
    <Label
      title={item.title}
      systemImage={item.symbol}
      modifiers={[lineLimit(1), tag(item.id), id(item.id)]}
    />
  );
  if (!item.children) return label;
  return (
    <DisclosureGroup
      isExpanded={state.expanded.has(item.id)}
      onIsExpandedChange={(isExpanded) => state.setExpanded(item.id, isExpanded)}
      // The list doesn't see a tag on the label.
      modifiers={[tag(item.id), id(item.id)]}
    >
      <DisclosureGroup.Label>{label}</DisclosureGroup.Label>
      {item.children.map((child) => (
        <Branch key={child.id} item={child} state={state} />
      ))}
    </DisclosureGroup>
  );
}
