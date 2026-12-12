import { createContext, use, type ReactElement } from 'react';

type SplitView = {
  /** Home and the sidebar toggle while the sidebar is hidden. Otherwise the sidebar has them. */
  relocatedButtons: ReactElement[];
};

export const SplitViewContext = createContext<SplitView>({ relocatedButtons: [] });

export const useSplitView = () => use(SplitViewContext);
