import { useState } from 'react';

import { pathTo, type Item } from '@/data/items';

/** What both outlines share, so that one can take over from the other without a visible change. */
export type OutlineState = {
  selection: string;
  expanded: ReadonlySet<string>;
  select: (id: string) => void;
  setExpanded: (id: string, isExpanded: boolean) => void;
};

export function useOutlineState(items: Item[], initialSelection: string): OutlineState {
  const [selection, select] = useState(initialSelection);
  const [expanded, setExpandedIds] = useState<ReadonlySet<string>>(() => {
    const ancestors = pathTo(initialSelection, items)?.slice(0, -1) ?? [];
    return new Set(ancestors.map((item) => item.id));
  });

  function setExpanded(id: string, isExpanded: boolean) {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (isExpanded) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return { selection, expanded, select, setExpanded };
}
