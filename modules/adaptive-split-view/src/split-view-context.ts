import { createContext, use } from 'react';

import type { BarItem } from './bar-items';

type SplitView = {
  isCompact: boolean;
  isLeftHidden: boolean;
  /** Home and the sidebar toggle while the left pane is hidden. Otherwise that pane has them. */
  movedItems: BarItem[];
  /** What the split view adds to the left pane. */
  left: {
    leading: BarItem[];
    trailing: BarItem[];
    maxWidth: number;
    showsGrip: boolean;
  };
};

export const SplitViewContext = createContext<SplitView | null>(null);

export function useSplitViewContext() {
  const splitView = use(SplitViewContext);
  if (!splitView) throw new Error('This must be inside an AdaptiveSplitView.');
  return splitView;
}

/** For the views in the panes of an `AdaptiveSplitView`. */
export function useSplitView() {
  const { isCompact, isLeftHidden } = useSplitViewContext();
  return {
    /** Whether the window has room for only one pane. */
    isCompact,
    /** Never while the window has room for only one pane. */
    isLeftHidden,
  };
}

/** The side of the split view that a `Pane` is on. */
export const PaneSideContext = createContext<'left' | 'right'>('right');
