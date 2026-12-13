import { Button, Group, Menu, Section, Toggle, ToolbarItem } from '@expo/ui/swift-ui';
import { accessibilityLabel, disabled, labelStyle } from '@expo/ui/swift-ui/modifiers';
import type { ComponentProps, ReactElement } from 'react';

type SFSymbol = NonNullable<ComponentProps<typeof Button>['systemImage']>;

type IconItem = {
  /** Unique among the items at the same end of the bar. */
  id: string;
  /** The bar shows only the icon, so VoiceOver reads this. */
  label: string;
  icon: SFSymbol;
  disabled?: boolean;
};

export type BarButton = IconItem & { onPress: () => void; menu?: undefined };

export type BarMenu = IconItem & {
  menu: (MenuItem | MenuSection)[];
  /** When set, a tap calls this and a long press opens the menu. */
  onPress?: () => void;
};

/** For what the plain items can't do. */
export type CustomBarItem = {
  id: string;
  /** VoiceOver reads this instead of the element's own label. */
  label: string;
  /** One Expo UI view. */
  element: ReactElement;
};

/** A button, a menu or a custom element in a pane's bar. */
export type BarItem = BarButton | BarMenu | CustomBarItem;

export type MenuItem = {
  id: string;
  label: string;
  icon?: SFSymbol;
  onPress: () => void;
  disabled?: boolean;
  /** Set it, also to `false`, to make the item a choice with a checkmark. */
  checked?: boolean;
};

export type MenuSection = { id: string; title: string; items: MenuItem[] };

type ToolbarItemsProps = {
  placement: 'topBarLeading' | 'topBarTrailing';
  /** From left to right. */
  items: BarItem[];
};

/** The items at one end of a toolbar. Goes inside `Toolbar.Content`. */
export function ToolbarItems({ placement, items }: ToolbarItemsProps) {
  // `Toolbar` adds each item before the previous one.
  return items
    .map((item) => (
      <ToolbarItem key={item.id} placement={placement}>
        <BarItemView item={item} />
      </ToolbarItem>
    ))
    .reverse();
}

function BarItemView({ item }: { item: BarItem }) {
  if ('element' in item) {
    return <Group modifiers={[accessibilityLabel(item.label)]}>{item.element}</Group>;
  }
  const modifiers = [labelStyle('iconOnly'), disabled(item.disabled ?? false)];
  if (!item.menu) {
    return (
      <Button
        label={item.label}
        systemImage={item.icon}
        onPress={item.onPress}
        modifiers={modifiers}
      />
    );
  }
  return (
    <Menu
      label={item.label}
      systemImage={item.icon}
      onPrimaryAction={item.onPress}
      modifiers={modifiers}
    >
      {item.menu.map((entry) =>
        'items' in entry ? (
          <Section key={entry.id} title={entry.title}>
            {entry.items.map((child) => (
              <MenuItemView key={child.id} item={child} />
            ))}
          </Section>
        ) : (
          <MenuItemView key={entry.id} item={entry} />
        ),
      )}
    </Menu>
  );
}

function MenuItemView({ item }: { item: MenuItem }) {
  const { label, icon, onPress, checked } = item;
  const modifiers = [disabled(item.disabled ?? false)];
  return checked === undefined ? (
    <Button label={label} systemImage={icon} onPress={onPress} modifiers={modifiers} />
  ) : (
    // Not an inline `Picker`, because in a menu that hides its label.
    <Toggle
      label={label}
      systemImage={icon}
      isOn={checked}
      onIsOnChange={onPress}
      modifiers={modifiers}
    />
  );
}
