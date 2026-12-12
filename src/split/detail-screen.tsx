import { Toolbar } from '@expo/ui/swift-ui';
import type { ReactElement, ReactNode } from 'react';

import { toolbarSpacer } from '../../modules/split-view-modifiers';

import { useSplitView } from './split-view-context';
import { ToolbarItems } from './toolbar-items';

type DetailScreenProps = {
  /** An Expo UI view. Put a React Native view in a `ReactNativeColumn`. */
  children: ReactNode;
  /** Toolbar buttons and menus, from left to right. */
  leading?: ReactElement[];
  trailing?: ReactElement[];
};

/**
 * What an `AdaptiveSplitView` shows in its detail column, or one screen of a `DetailStack` there.
 * While the sidebar is hidden, its toolbar also has the Home button and the sidebar toggle.
 */
export function DetailScreen({ children, leading = [], trailing = [] }: DetailScreenProps) {
  const { relocatedButtons } = useSplitView();
  const [first, ...rest] = [...relocatedButtons, ...leading];
  const inner = rest.length > 0 || trailing.length > 0;

  // Two toolbars, because the spacer that separates the first button from the others is a modifier,
  // so it can only go between them. The outer toolbar's button comes first.
  return (
    <Toolbar>
      <Toolbar modifiers={rest.length > 0 ? [toolbarSpacer('topBarLeading')] : []}>
        {children}
        {inner && (
          <Toolbar.Content>
            <ToolbarItems placement="topBarLeading" items={rest} />
            <ToolbarItems placement="topBarTrailing" items={trailing} />
          </Toolbar.Content>
        )}
      </Toolbar>
      {first && (
        <Toolbar.Content>
          <ToolbarItems placement="topBarLeading" items={[first]} />
        </Toolbar.Content>
      )}
    </Toolbar>
  );
}
