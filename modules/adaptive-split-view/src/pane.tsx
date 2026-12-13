import { use, type ReactNode } from 'react';
import type { ColorValue } from 'react-native';

import type { BarItem } from './bar-items';
import { LeftPane } from './left-pane';
import { ReactNativeContent } from './react-native-content';
import { RightPane } from './right-pane';
import { PaneSideContext } from './split-view-context';

export type PaneProps = {
  /**
   * The left pane's bar shows it. The right pane's bar doesn't: there it is only for the list of a
   * long press on the Back button.
   */
  title: string;
  /** Bar items from left to right, after the ones that the split view adds. */
  leading?: BarItem[];
  /** Bar items from left to right. In the left pane, the sidebar toggle follows them. */
  trailing?: BarItem[];
  /** A view of the `kind` below. */
  children: ReactNode;
} & (
  | {
      /**
       * What `children` is. React can't tell the two apart, and an Expo UI view without
       * `expo-ui` crashes the app.
       */
      kind?: 'react-native';
      /** Unlike the view's own background, it also fills the area behind the other pane and bars. */
      backgroundColor?: ColorValue;
    }
  | { kind: 'expo-ui'; backgroundColor?: undefined }
);

/** One side of an `AdaptiveSplitView`, or one page of a `PaneStack`: a view and its bar items. */
export function Pane({
  title,
  leading = [],
  trailing = [],
  children,
  kind = 'react-native',
  backgroundColor,
}: PaneProps) {
  const SidePane = use(PaneSideContext) === 'left' ? LeftPane : RightPane;
  return (
    <SidePane title={title} leading={leading} trailing={trailing}>
      {kind === 'expo-ui' ? (
        children
      ) : (
        <ReactNativeContent backgroundColor={backgroundColor}>{children}</ReactNativeContent>
      )}
    </SidePane>
  );
}
