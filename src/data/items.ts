import type { SFSymbol } from 'sf-symbols-typescript';

/** A node in a space's page tree: a page or a folder. */
export type Item = {
  /** The title. Titles are unique within a space, as they are in Confluence. */
  id: string;
  title: string;
  symbol: SFSymbol;
  /** Shown under the title in the tab's list. */
  subtitle: string;
  /** Shown at the top of the detail. */
  summary: string;
  facts: [label: string, value: string][];
  /** Missing on items without children, so that only items with children can expand. */
  children?: Item[];
};

type PageInput = {
  title: string;
  symbol?: SFSymbol;
  excerpt: string;
  author: string;
  updated: string;
  status?: string;
  labels: string;
  children?: Item[];
};

export function page({
  title,
  symbol = 'doc.text',
  excerpt,
  author,
  updated,
  status = 'Current',
  labels,
  children,
}: PageInput): Item {
  return {
    id: title,
    title,
    symbol,
    subtitle: excerpt,
    summary: excerpt,
    facts: [
      ['Type', 'Page'],
      ['Author', author],
      ['Last updated', updated],
      ['Status', status],
      ['Labels', labels],
    ],
    children,
  };
}

type FolderInput = { title: string; summary: string; updated: string; children: Item[] };

export function folder({ title, summary, updated, children }: FolderInput): Item {
  const count = children.length === 1 ? '1 item' : `${children.length} items`;
  return {
    id: title,
    title,
    symbol: 'folder',
    subtitle: count,
    summary,
    facts: [
      ['Type', 'Folder'],
      ['Contents', count],
      ['Last updated', updated],
    ],
    children,
  };
}

/** Builds a deep branch from a flat list: each page becomes the child of the one before it. */
export function nested(...pages: Item[]): Item {
  return pages.reduceRight((child, parent) => ({ ...parent, children: [child] }));
}

/** The items from the top level down to the given one, or `undefined` if it isn't here. */
export function pathTo(id: string, items: Item[]): Item[] | undefined {
  for (const item of items) {
    if (item.id === id) return [item];
    const path = item.children && pathTo(id, item.children);
    if (path) return [item, ...path];
  }
}
