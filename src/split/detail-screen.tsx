import { Button, Menu, Spacer, Toolbar, ToolbarItem } from '@expo/ui/swift-ui';
import {
  labelStyle,
  navigationBarTitleDisplayMode,
  navigationTitle,
} from '@expo/ui/swift-ui/modifiers';
import { useEffect, type ReactElement, type ReactNode } from 'react';

import {
  emptyToolbarItem,
  hideBackButton,
  toolbarSpacer,
} from '../../modules/split-view-modifiers';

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

  const back = <BackButton key="back" earlierTitles={earlierTitles} onGoBackTo={goBackTo} />;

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
      {/* The outer group comes first. */}
      <LeadingGroup items={relocatedButtons.slice(0, 1)}>
        <LeadingGroup items={relocatedButtons.slice(1)} isSeparate>
          <LeadingGroup
            items={hasOwnBackButton ? [back] : []}
            isSeparate
            keepsPlace={isSidebarHidden && leading.length === 0}
          >
            <LeadingGroup items={leading} isSeparate={isSidebarHidden}>
              {children}
            </LeadingGroup>
          </LeadingGroup>
        </LeadingGroup>
      </LeadingGroup>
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
  /** Puts a space before the group. */
  isSeparate?: boolean;
  /** Leaves room for one button while there are no items. */
  keepsPlace?: boolean;
  children: ReactNode;
};

/**
 * Adds buttons to the left end of the toolbar. Each group has a toolbar of its own, because the
 * space between two groups is a modifier, so it can only go between toolbars.
 */
function LeadingGroup({ items, isSeparate, keepsPlace, children }: LeadingGroupProps) {
  const isEmpty = items.length === 0;
  return (
    // Also there without buttons, or `children` would start over when the buttons come and go.
    <Toolbar
      modifiers={[
        ...(isEmpty && keepsPlace ? [emptyToolbarItem()] : []),
        ...(isSeparate && (!isEmpty || keepsPlace) ? [toolbarSpacer('topBarLeading')] : []),
      ]}
    >
      {children}
      {!isEmpty && (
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
