import { Spacer, Toolbar, ToolbarItem } from '@expo/ui/swift-ui';
import { navigationBarTitleDisplayMode, navigationTitle } from '@expo/ui/swift-ui/modifiers';
import { useEffect, type ReactNode } from 'react';

import { ToolbarItems, type BarItem } from './bar-items';
import { emptyToolbarItem, hideBackButton, toolbarSpacer } from './modifiers';
import { useSplitViewContext } from './split-view-context';
import { useStackedPage } from './stacked-page-context';

type RightPaneProps = {
  title: string;
  leading: BarItem[];
  trailing: BarItem[];
  /** An Expo UI view. */
  children: ReactNode;
};

/**
 * The right pane, or one page of a `PaneStack` there. While the left pane is hidden, its toolbar
 * starts with the Home button and the sidebar toggle. The system always puts its Back button
 * first, so a pushed page then has its own, after those two.
 */
export function RightPane({ title, leading, trailing, children }: RightPaneProps) {
  const { isLeftHidden, movedItems } = useSplitViewContext();
  const { earlierTitles, goBackTo, setTitle } = useStackedPage();
  const hasOwnBackButton = isLeftHidden && earlierTitles.length > 0;

  useEffect(() => setTitle(title));

  return (
    // Without a title, a page pushed while the window is compact has no toolbar, and so no Back
    // button, after the window becomes wide.
    <Toolbar
      modifiers={[
        navigationTitle(title),
        navigationBarTitleDisplayMode('inline'),
        hideBackButton(hasOwnBackButton),
      ]}
    >
      {/* The outer group comes first. */}
      <LeadingGroup items={movedItems.slice(0, 1)}>
        <LeadingGroup items={movedItems.slice(1)} isSeparate>
          <LeadingGroup
            items={hasOwnBackButton ? [backItem(earlierTitles, goBackTo)] : []}
            isSeparate
            keepsPlace={isLeftHidden && leading.length === 0}
          >
            <LeadingGroup items={leading} isSeparate={isLeftHidden}>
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
  items: BarItem[];
  /** Puts a space before the group. */
  isSeparate?: boolean;
  /** Leaves room for one button while there are no items. */
  keepsPlace?: boolean;
  children: ReactNode;
};

/**
 * Adds items to the left end of the toolbar. Each group has a toolbar of its own, because the
 * space between two groups is a modifier, so it can only go between toolbars.
 */
function LeadingGroup({ items, isSeparate, keepsPlace, children }: LeadingGroupProps) {
  const isEmpty = items.length === 0;
  return (
    // Also there without items, or `children` would start over when the items come and go.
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

/** Like the system's: a tap goes back one page, and a long press lists the earlier ones. */
function backItem(earlierTitles: string[], goBackTo: (index: number) => void): BarItem {
  return {
    id: 'back',
    label: 'Back',
    icon: 'chevron.backward',
    onPress: () => goBackTo(earlierTitles.length - 1),
    menu: earlierTitles
      .map((title, index) => ({
        id: String(index),
        label: title,
        onPress: () => goBackTo(index),
      }))
      .reverse(),
  };
}
