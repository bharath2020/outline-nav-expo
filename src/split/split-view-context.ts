import { createContext, use, type ReactElement } from 'react';

type SplitView = {
  /** Whether the window has room for only one column. */
  isCompact: boolean;
  /** Never while the window has room for only one column. */
  isSidebarHidden: boolean;
  /** Home and the sidebar toggle while the sidebar is hidden. Otherwise the sidebar has them. */
  relocatedButtons: ReactElement[];
};

export const SplitViewContext = createContext<SplitView>({
  isCompact: false,
  isSidebarHidden: false,
  relocatedButtons: [],
});

/** For the views in the slots of an `AdaptiveSplitView`. */
export const useSplitView = () => use(SplitViewContext);
