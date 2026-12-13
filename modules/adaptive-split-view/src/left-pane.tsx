import { Capsule, Overlay, Toolbar } from '@expo/ui/swift-ui';
import {
  accessibilityHidden,
  foregroundStyle,
  frame,
  navigationBarTitleDisplayMode,
  navigationSplitViewColumnWidth,
  navigationTitle,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import type { ReactNode } from 'react';

import { ToolbarItems, type BarItem } from './bar-items';
import { removeSidebarToggle } from './modifiers';
import { useSplitViewContext } from './split-view-context';

type LeftPaneProps = {
  title: string;
  leading: BarItem[];
  trailing: BarItem[];
  /** An Expo UI view. */
  children: ReactNode;
};

/** The left pane. Its toolbar starts with the Home button and ends with the sidebar toggle. */
export function LeftPane({ title, leading, trailing, children }: LeftPaneProps) {
  const { left } = useSplitViewContext();
  const allLeading = [...left.leading, ...leading];
  const allTrailing = [...trailing, ...left.trailing];
  return (
    <Toolbar
      modifiers={[
        navigationTitle(title),
        navigationBarTitleDisplayMode('inline'),
        removeSidebarToggle(),
        navigationSplitViewColumnWidth({ min: 280, ideal: 380, max: left.maxWidth }),
      ]}
    >
      <Overlay alignment="trailing">
        {children}
        {left.showsGrip && (
          <Overlay.Content>
            <ColumnGrip />
          </Overlay.Content>
        )}
      </Overlay>
      {allLeading.length + allTrailing.length > 0 && (
        <Toolbar.Content>
          <ToolbarItems placement="topBarLeading" items={allLeading} />
          <ToolbarItems placement="topBarTrailing" items={allTrailing} />
        </Toolbar.Content>
      )}
    </Toolbar>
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
