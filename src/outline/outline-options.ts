import { useState } from 'react';
import { Settings } from 'react-native';

/** What draws the outline. */
export type OutlineEngine = 'react-native' | 'expo-ui';

/**
 * How the outline makes room for deep titles: it scrolls sideways, or its column can be dragged
 * wider than half the window. A SwiftUI `List` can't scroll sideways, so the Expo UI outline is
 * always resizable.
 */
export type OutlineStyle = 'scrolling' | 'resizable';

/** How the outline's column shares the window with the detail: the names of SwiftUI's styles. */
export type SidebarLayout = 'automatic' | 'balanced' | 'prominentDetail';

export type OutlineOptions = {
  engine: OutlineEngine;
  style: OutlineStyle;
  layout: SidebarLayout;
};

const KEY = 'outlineOptions';
const defaults: OutlineOptions = {
  engine: 'react-native',
  style: 'scrolling',
  layout: 'automatic',
};

/** The choices in the outline's menu. `Settings` is iOS's user defaults, so the app remembers them. */
export function useOutlineOptions() {
  const [options, setOptions] = useState<OutlineOptions>(() => ({
    ...defaults,
    ...Settings.get(KEY),
  }));

  function changeOptions(change: Partial<OutlineOptions>) {
    const next = { ...options, ...change };
    setOptions(next);
    Settings.set({ [KEY]: next });
  }

  return [options, changeOptions] as const;
}
