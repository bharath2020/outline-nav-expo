import { Button, Menu, Spacer, Toolbar, ToolbarItem } from '@expo/ui/swift-ui';
import {
  labelStyle,
  navigationBarTitleDisplayMode,
  navigationTitle,
} from '@expo/ui/swift-ui/modifiers';
import { useEffect, type ReactElement, type ReactNode } from 'react';

import { hideBackButton, toolbarSpacer } from '../../modules/split-view-modifiers';

import { useStackedScreen } from './detail-stack-context';
import { useSplitView } from './split-view-context';
import { ToolbarItems } from './toolbar-items';

type DetailScreenProps = {
  /** Only for the menu of a long press on the Back button. The toolbar doesn't show it. */
  title: string;
  /** An Expo UI view. Put a React Native view in a `ReactNativeColumn`. */
  children: ReactNode;
  /** Toolbar buttons and menus, from left to right. */
  leading?: ReactElement[];
  trailing?: ReactElement[];
};

/**
 * What an `AdaptiveSplitView` shows in its detail column, or one screen of a `DetailStack` there.
 * While the sidebar is hidden, its toolbar starts with the Home button and the sidebar toggle. The
 * system always puts its Back button first, so a pushed screen then has its own, after those two.
 */
export function DetailScreen({ title, children, leading = [], trailing = [] }: DetailScreenProps) {
  const { isSidebarHidden, relocatedButtons } = useSplitView();
  const { earlierTitles, goBackTo, setTitle } = useStackedScreen();
  const hasOwnBackButton = isSidebarHidden && earlierTitles.length > 0;

  useEffect(() => setTitle(title));

  const groups = [
    relocatedButtons.slice(0, 1),
    relocatedButtons.slice(1),
    hasOwnBackButton
      ? [<BackButton key="back" earlierTitles={earlierTitles} onGoBackTo={goBackTo} />]
      : [],
    leading,
  ];

  return (
    // Without a title, a screen pushed while the window is compact has no toolbar, and so no Back
    // button, after the window becomes wide.
    <Toolbar
      modifiers={[
        navigationTitle(title),
        navigationBarTitleDisplayMode('inline'),
        hideBackButton(hasOwnBackButton),
      ]}
    >
      {/* The outer toolbar's buttons come first. */}
      {groups.reduceRight<ReactNode>(
        (content, group, index) => (
          <LeadingGroup
            items={group}
            isSeparate={groups.slice(0, index).some((earlier) => earlier.length > 0)}
          >
            {content}
          </LeadingGroup>
        ),
        children,
      )}
      <Toolbar.Content>
        {/* Takes the title's place. */}
        <ToolbarItem placement="principal">
          <Spacer />
        </ToolbarItem>
        <ToolbarItems placement="topBarTrailing" items={trailing} />
      </Toolbar.Content>
    </Toolbar>
  );
}

type LeadingGroupProps = {
  items: ReactElement[];
  /** Whether a space goes between this group and the one before it. */
  isSeparate: boolean;
  children: ReactNode;
};

/**
 * Adds buttons to the left end of the toolbar. Each group has a toolbar of its own, because the
 * space between two groups is a modifier, so it can only go between toolbars.
 */
function LeadingGroup({ items, isSeparate, children }: LeadingGroupProps) {
  return (
    // Also there without buttons, or `children` would start over when the buttons come and go.
    <Toolbar modifiers={items.length > 0 && isSeparate ? [toolbarSpacer('topBarLeading')] : []}>
      {children}
      {items.length > 0 && (
        <Toolbar.Content>
          <ToolbarItems placement="topBarLeading" items={items} />
        </Toolbar.Content>
      )}
    </Toolbar>
  );
}

type BackButtonProps = { earlierTitles: string[]; onGoBackTo: (index: number) => void };

/** Like the system's: a tap goes back one screen, and a long press lists the earlier ones. */
function BackButton({ earlierTitles, onGoBackTo }: BackButtonProps) {
  const last = earlierTitles.length - 1;
  return (
    <Menu
      label="Back"
      systemImage="chevron.backward"
      onPrimaryAction={() => onGoBackTo(last)}
      modifiers={[labelStyle('iconOnly')]}
    >
      {earlierTitles
        .map((title, index) => (
          <Button key={index} label={title} onPress={() => onGoBackTo(index)} />
        ))
        .reverse()}
    </Menu>
  );
}
