import { createContext, use } from 'react';

type StackedPage = {
  /** The pages below this one, from the root up. Empty for the root. */
  earlierTitles: string[];
  /** Goes back to the page at this index in `earlierTitles`. */
  goBackTo: (index: number) => void;
  /** Tells the stack this page's title, for the Back menus of the pages above it. */
  setTitle: (title: string) => void;
};

/** What a `PaneStack` tells each of its pages. */
export const StackedPageContext = createContext<StackedPage>({
  earlierTitles: [],
  goBackTo: () => {},
  setTitle: () => {},
});

export const useStackedPage = () => use(StackedPageContext);
