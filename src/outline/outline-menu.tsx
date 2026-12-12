import { Menu, Section, Toggle } from '@expo/ui/swift-ui';
import { labelStyle } from '@expo/ui/swift-ui/modifiers';

import type { SplitViewLayout } from '@/split/adaptive-split-view';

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

type OutlineMenuProps = {
  options: OutlineOptions;
  onChange: (change: Partial<OutlineOptions>) => void;
};

/** The choices that the app remembers: what draws the outline, its style, and the sidebar layout. */
export function OutlineMenu({ options, onChange }: OutlineMenuProps) {
  return (
    <Menu
      label="Outline Options"
      systemImage="list.bullet.indent"
      modifiers={[labelStyle('iconOnly')]}
    >
      <Choice
        label="Outline Engine"
        titles={engines}
        selection={options.engine}
        onSelect={(engine) => onChange({ engine })}
      />
      {options.engine === 'react-native' && (
        <Choice
          label="Outline Style"
          titles={outlineStyles}
          selection={options.style}
          onSelect={(style) => onChange({ style })}
        />
      )}
      <Choice
        label="Sidebar"
        titles={layouts}
        selection={options.layout}
        onSelect={(layout) => onChange({ layout })}
      />
    </Menu>
  );
}

type ChoiceProps<Value extends string> = {
  label: string;
  titles: Record<Value, string>;
  selection: Value;
  onSelect: (value: Value) => void;
};

/** One choice. It isn't an inline `Picker`, because in a menu that hides its label. */
function Choice<Value extends string>({ label, titles, selection, onSelect }: ChoiceProps<Value>) {
  return (
    <Section title={label}>
      {(Object.keys(titles) as Value[]).map((value) => (
        <Toggle
          key={value}
          label={titles[value]}
          isOn={value === selection}
          onIsOnChange={() => onSelect(value)}
        />
      ))}
    </Section>
  );
}
