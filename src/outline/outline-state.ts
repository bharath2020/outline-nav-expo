import { useState } from 'react';

import { pathTo, type Item } from '@/data/items';

/** What both outlines share, so that one can take over from the other without a visible change. */
export type OutlineState = {
  selection: string;
  expanded: ReadonlySet<string>;
  open: (id: string) => void;
  setExpanded: (id: string, isExpanded: boolean) => void;
};

/** The outline's open folders, and the stack of pages in the detail. The top page is selected. */
export function useOutlineState(items: Item[], initialPage: string) {
  const [stack, setStack] = useState([initialPage]);
  const [expanded, setExpandedIds] = useState<ReadonlySet<string>>(
    () => new Set(ancestorsOf(initialPage, items)),
  );
  const selection = stack[stack.length - 1];

  /** Changes the stack, and opens the folders above its top page in the outline. */
  function changeStack(newStack: string[]) {
    setStack(newStack);
    const top = newStack[newStack.length - 1];
    setExpandedIds((current) => new Set([...current, ...ancestorsOf(top, items)]));
  }

  /** Pushes a page, unless it is already on top. */
  function open(id: string) {
    if (id !== selection) changeStack([...stack, id]);
  }

  function setExpanded(id: string, isExpanded: boolean) {
    setExpandedIds((current) => {
      const next = new Set(current);
      if (isExpanded) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return { selection, expanded, open, setExpanded, stack, changeStack };
}

function ancestorsOf(id: string, items: Item[]) {
  const path = pathTo(id, items) ?? [];
  return path.slice(0, -1).map((item) => item.id);
}
