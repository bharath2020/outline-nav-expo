import { createContext, use } from 'react';

type StackedScreen = {
  /** The screens below this one, from the root up. Empty for the root. */
  earlierTitles: string[];
  /** Goes back to the screen at this index in `earlierTitles`. */
  goBackTo: (index: number) => void;
  /** Tells the stack this screen's title, for the Back menus of the screens above it. */
  setTitle: (title: string) => void;
};

/** What a `DetailStack` tells each of its screens. */
export const DetailStackContext = createContext<StackedScreen>({
  earlierTitles: [],
  goBackTo: () => {},
  setTitle: () => {},
});

export const useStackedScreen = () => use(DetailStackContext);
