import { Button, ToolbarItem } from '@expo/ui/swift-ui';
import { labelStyle } from '@expo/ui/swift-ui/modifiers';
import type { ReactElement } from 'react';
import type { SFSymbol } from 'sf-symbols-typescript';

type ToolbarItemsProps = {
  placement: 'topBarLeading' | 'topBarTrailing';
  /** From left to right. */
  items: ReactElement[];
};

/** The buttons and menus at one end of a toolbar. Goes inside `Toolbar.Content`. */
export function ToolbarItems({ placement, items }: ToolbarItemsProps) {
  // `Toolbar` adds each item before the previous one.
  return items
    .map((item, index) => (
      <ToolbarItem key={index} placement={placement}>
        {item}
      </ToolbarItem>
    ))
    .reverse();
}

type IconButtonProps = { label: string; icon: SFSymbol; onPress: () => void };

/** A toolbar button whose label is for VoiceOver only. */
export function IconButton({ label, icon, onPress }: IconButtonProps) {
  return (
    <Button
      label={label}
      systemImage={icon}
      onPress={onPress}
      modifiers={[labelStyle('iconOnly')]}
    />
  );
}
