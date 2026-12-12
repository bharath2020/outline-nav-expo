import type { SFSymbol } from 'sf-symbols-typescript';

import type { Item } from './items';
import { design, engineering, handbook, product } from './mock-data';

export type SpaceId = 'engineering' | 'product' | 'design' | 'handbook';

export type Space = {
  title: string;
  /** The short Confluence space key. */
  key: string;
  symbol: SFSymbol;
  items: Item[];
};

/** The four tabs. Each one is a Confluence space with its own page tree. */
export const spaces: Record<SpaceId, Space> = {
  engineering: { title: 'Engineering', key: 'ENG', symbol: 'hammer', items: engineering },
  product: { title: 'Product', key: 'PROD', symbol: 'shippingbox', items: product },
  design: { title: 'Design', key: 'DES', symbol: 'paintpalette', items: design },
  handbook: { title: 'Team Handbook', key: 'TEAM', symbol: 'book', items: handbook },
};
