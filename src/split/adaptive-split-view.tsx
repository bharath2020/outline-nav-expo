import { Capsule, Group, Host, NavigationSplitView, Overlay, Toolbar } from '@expo/ui/swift-ui';
import {
  accessibilityHidden,
  foregroundStyle,
  frame,
  navigationBarTitleDisplayMode,
  navigationSplitViewColumnWidth,
  navigationSplitViewStyle,
  navigationTitle,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import type { ReactElement, ReactNode } from 'react';

import {
  onHorizontalSizeClassChange,
  removeSidebarToggle,
} from '../../modules/split-view-modifiers';

import { SplitViewContext } from './split-view-context';
import { IconButton, ToolbarItems } from './toolbar-items';
import { useColumns } from './use-columns';

/** How the sidebar shares the window with the detail: the names of SwiftUI's styles. */
export type SplitViewLayout = 'automatic' | 'balanced' | 'prominentDetail';

/** The column that a window with room for only one shows. */
export type CompactColumn = 'sidebar' | 'detail';

type AdaptiveSplitViewProps = {
  /** An Expo UI view. Put a React Native view in a `ReactNativeColumn`. */
  sidebar: ReactNode;
  sidebarTitle: string;
  /** Toolbar buttons and menus from left to right, after the Home button. */
  sidebarLeading?: ReactElement[];
  /** Toolbar buttons and menus from left to right, before the sidebar toggle. */
  sidebarTrailing?: ReactElement[];
  /** A `DetailScreen`, or a `DetailStack` of them. */
  detail: ReactElement;
  /** Set it to `detail` when the user selects something in the sidebar. */
  compactColumn: CompactColumn;
  onCompactColumnChange: (column: CompactColumn) => void;
  layout?: SplitViewLayout;
  /** Whether the sidebar can be dragged past half of the window. */
  isResizable?: boolean;
  /** In points. */
  maxSidebarWidth?: number;
  showsSidebarToggle?: boolean;
  /** Shows a Home button when set. */
  onHome?: () => void;
};

/**
 * A sidebar and a detail in a SwiftUI `NavigationSplitView`. It fills its parent. A narrow window
 * shows one column at a time. While the sidebar is hidden, its Home button and its toggle move to
 * the detail.
 */
export function AdaptiveSplitView({
  sidebar,
  sidebarTitle,
  sidebarLeading = [],
  sidebarTrailing = [],
  detail,
  compactColumn,
  onCompactColumnChange,
  layout = 'automatic',
  isResizable = false,
  // 400 points is also the system's default limit.
  maxSidebarWidth = isResizable ? 900 : 400,
  showsSidebarToggle = true,
  onHome,
}: AdaptiveSplitViewProps) {
  const { isCompact, changeSizeClass, visibility, setVisibility, requestVisibility } = useColumns(
    compactColumn,
    onCompactColumnChange,
  );
  const isSidebarHidden = !isCompact && visibility === 'detailOnly';

  const home = onHome ? [<IconButton key="home" label="Home" icon="house" onPress={onHome} />] : [];
  const toggle =
    showsSidebarToggle && !isCompact
      ? [
          <IconButton
            key="toggle"
            label="Toggle Sidebar"
            icon="sidebar.leading"
            onPress={() => setVisibility(isSidebarHidden ? 'all' : 'detailOnly')}
          />,
        ]
      : [];
  const leading = [...home, ...sidebarLeading];
  const trailing = [...sidebarTrailing, ...toggle];

  return (
    <SplitViewContext
      value={{
        isCompact,
        isSidebarHidden,
        relocatedButtons: isSidebarHidden ? [...home, ...toggle] : [],
      }}
    >
      <Host style={{ flex: 1 }} ignoreSafeArea="all">
        <NavigationSplitView
          columnVisibility={visibility}
          onColumnVisibilityChange={requestVisibility}
          preferredCompactColumn={compactColumn}
          onPreferredCompactColumnChange={(column) =>
            onCompactColumnChange(column === 'sidebar' ? 'sidebar' : 'detail')
          }
          modifiers={[
            navigationSplitViewStyle(layout),
            onHorizontalSizeClassChange(changeSizeClass),
          ]}
        >
          <NavigationSplitView.Sidebar>
            <Toolbar
              modifiers={[
                navigationTitle(sidebarTitle),
                navigationBarTitleDisplayMode('inline'),
                removeSidebarToggle(),
                navigationSplitViewColumnWidth({ min: 280, ideal: 380, max: maxSidebarWidth }),
              ]}
            >
              <Overlay alignment="trailing">
                {sidebar}
                {/* Over the detail, the column has a fixed width. */}
                {isResizable && !isCompact && layout !== 'prominentDetail' && (
                  <Overlay.Content>
                    <ColumnGrip />
                  </Overlay.Content>
                )}
              </Overlay>
              {leading.length + trailing.length > 0 && (
                <Toolbar.Content>
                  <ToolbarItems placement="topBarLeading" items={leading} />
                  <ToolbarItems placement="topBarTrailing" items={trailing} />
                </Toolbar.Content>
              )}
            </Toolbar>
          </NavigationSplitView.Sidebar>
          <NavigationSplitView.Detail>
            <Group modifiers={[navigationSplitViewColumnWidth({ min: 320, ideal: 600 })]}>
              {detail}
            </Group>
          </NavigationSplitView.Detail>
        </NavigationSplitView>
      </Host>
    </SplitViewContext>
  );
}

/**
 * Shows that the column's edge can be dragged, because the system shows nothing there. It is only
 * a picture: the split view handles the drag.
 */
function ColumnGrip() {
  return (
    <Capsule
      modifiers={[
        foregroundStyle({ type: 'hierarchical', style: 'secondary' }),
        frame({ width: 5, height: 36 }),
        padding({ trailing: 4 }),
        accessibilityHidden(),
      ]}
    />
  );
}
