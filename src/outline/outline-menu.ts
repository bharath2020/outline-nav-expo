import type { BarMenu, MenuSection, SplitViewLayout } from 'adaptive-split-view';

import type { OutlineEngine, OutlineOptions, OutlineStyle } from './outline-options';

const engines: Record<OutlineEngine, string> = {
  'react-native': 'React Native',
  'expo-ui': 'Expo UI',
};
const outlineStyles: Record<OutlineStyle, string> = {
  scrolling: 'Scrolling',
  resizable: 'Resizable',
};
const layouts: Record<SplitViewLayout, string> = {
  automatic: 'Automatic',
  balanced: 'Side by Side',
  prominentDetail: 'Over Detail',
};

/** The choices that the app remembers: what draws the outline, its style, and the sidebar layout. */
export function outlineMenu(
  options: OutlineOptions,
  onChange: (change: Partial<OutlineOptions>) => void,
): BarMenu {
  return {
    id: 'options',
    label: 'Outline Options',
    icon: 'list.bullet.indent',
    menu: [
      choice('Outline Engine', engines, options.engine, (engine) => onChange({ engine })),
      ...(options.engine === 'react-native'
        ? [choice('Outline Style', outlineStyles, options.style, (style) => onChange({ style }))]
        : []),
      choice('Sidebar', layouts, options.layout, (layout) => onChange({ layout })),
    ],
  };
}

function choice<Value extends string>(
  title: string,
  labels: Record<Value, string>,
  selection: Value,
  onSelect: (value: Value) => void,
): MenuSection {
  return {
    id: title,
    title,
    items: (Object.keys(labels) as Value[]).map((value) => ({
      id: value,
      label: labels[value],
      checked: value === selection,
      onPress: () => onSelect(value),
    })),
  };
}
