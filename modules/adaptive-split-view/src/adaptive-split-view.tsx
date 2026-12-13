import { Group, Host, NavigationSplitView } from '@expo/ui/swift-ui';
import {
  navigationSplitViewColumnWidth,
  navigationSplitViewStyle,
} from '@expo/ui/swift-ui/modifiers';
import type { ReactElement } from 'react';

import type { BarItem } from './bar-items';
import { onHorizontalSizeClassChange } from './modifiers';
import { PaneSideContext, SplitViewContext } from './split-view-context';
import { useColumns } from './use-columns';

/** How the left pane shares the window with the right one: the names of SwiftUI's styles. */
export type SplitViewLayout = 'automatic' | 'balanced' | 'prominentDetail';

/** The pane that a window with room for only one shows. */
export type CompactPane = 'left' | 'right';

export type AdaptiveSplitViewProps = {
  /** A `Pane`. */
  left: ReactElement;
  /** A `Pane`, or a `PaneStack` of them. */
  right: ReactElement;
  /** Set it to `right` when the user selects something in the left pane. */
  compactPane: CompactPane;
  onCompactPaneChange: (pane: CompactPane) => void;
  layout?: SplitViewLayout;
  /** Whether the left pane can be dragged past half of the window. */
  isResizable?: boolean;
  /** In points. */
  maxLeftWidth?: number;
  showsSidebarToggle?: boolean;
  /** Shows a Home button when set. */
  onHome?: () => void;
};

/**
 * A left and a right pane in a SwiftUI `NavigationSplitView`. It fills its parent. A narrow window
 * shows one pane at a time. While the left pane is hidden, its Home button and its toggle move to
 * the right one.
 */
export function AdaptiveSplitView({
  left,
  right,
  compactPane,
  onCompactPaneChange,
  layout = 'automatic',
  isResizable = false,
  // 400 points is also the system's default limit.
  maxLeftWidth = isResizable ? 900 : 400,
  showsSidebarToggle = true,
  onHome,
}: AdaptiveSplitViewProps) {
  const { isCompact, changeSizeClass, visibility, setVisibility, requestVisibility } = useColumns(
    compactPane,
    onCompactPaneChange,
  );
  const isLeftHidden = !isCompact && visibility === 'detailOnly';

  // A caller's item can be next to these, so their ids must not be ones that a caller would use.
  const home: BarItem[] = onHome
    ? [{ id: 'AdaptiveSplitView.home', label: 'Home', icon: 'house', onPress: onHome }]
    : [];
  const toggle: BarItem[] =
    showsSidebarToggle && !isCompact
      ? [
          {
            id: 'AdaptiveSplitView.toggle',
            label: 'Toggle Sidebar',
            icon: 'sidebar.leading',
            onPress: () => setVisibility(isLeftHidden ? 'all' : 'detailOnly'),
          },
        ]
      : [];

  return (
    <SplitViewContext
      value={{
        isCompact,
        isLeftHidden,
        movedItems: isLeftHidden ? [...home, ...toggle] : [],
        left: {
          leading: home,
          trailing: toggle,
          maxWidth: maxLeftWidth,
          // Over the right pane, the left one has a fixed width.
          showsGrip: isResizable && !isCompact && layout !== 'prominentDetail',
        },
      }}
    >
      <Host style={{ flex: 1 }} ignoreSafeArea="all">
        <NavigationSplitView
          columnVisibility={visibility}
          onColumnVisibilityChange={requestVisibility}
          preferredCompactColumn={compactPane === 'left' ? 'sidebar' : 'detail'}
          onPreferredCompactColumnChange={(column) =>
            onCompactPaneChange(column === 'sidebar' ? 'left' : 'right')
          }
          modifiers={[
            navigationSplitViewStyle(layout),
            onHorizontalSizeClassChange(changeSizeClass),
          ]}
        >
          <NavigationSplitView.Sidebar>
            <PaneSideContext value="left">{left}</PaneSideContext>
          </NavigationSplitView.Sidebar>
          <NavigationSplitView.Detail>
            <Group modifiers={[navigationSplitViewColumnWidth({ min: 320, ideal: 600 })]}>
              <PaneSideContext value="right">{right}</PaneSideContext>
            </Group>
          </NavigationSplitView.Detail>
        </NavigationSplitView>
      </Host>
    </SplitViewContext>
  );
}
