import { Group, RNHostView } from '@expo/ui/swift-ui';
import { background, ignoreSafeArea } from '@expo/ui/swift-ui/modifiers';
import type { ReactElement } from 'react';
import type { ColorValue } from 'react-native';

type ReactNativeColumnProps = {
  children: ReactElement;
  /** Unlike the view's own background, it also fills the area behind the sidebar and side bars. */
  color?: ColorValue;
};

/** Fills a split view's column, or a screen of its detail stack, with a React Native view. */
export function ReactNativeColumn({ children, color }: ReactNativeColumnProps) {
  return (
    // Without the horizontal safe area, the view would run under the sidebar.
    <Group
      modifiers={[ignoreSafeArea({ edges: 'vertical' }), ...(color ? [background(color)] : [])]}
    >
      <RNHostView>{children}</RNHostView>
    </Group>
  );
}
