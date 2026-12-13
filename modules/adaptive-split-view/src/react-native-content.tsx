import { Group, RNHostView } from '@expo/ui/swift-ui';
import { background, ignoreSafeArea } from '@expo/ui/swift-ui/modifiers';
import type { ReactNode } from 'react';
import type { ColorValue } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

type ReactNativeContentProps = { children: ReactNode; backgroundColor?: ColorValue };

/**
 * Fills a pane with a React Native view. `useSafeAreaInsets` gives that view the pane's insets,
 * with its toolbar.
 */
export function ReactNativeContent({ children, backgroundColor }: ReactNativeContentProps) {
  return (
    // Without the horizontal safe area, the view would run under the left pane.
    <Group
      modifiers={[
        ignoreSafeArea({ edges: 'vertical' }),
        ...(backgroundColor ? [background(backgroundColor)] : []),
      ]}
    >
      <RNHostView>
        <SafeAreaProvider>{children}</SafeAreaProvider>
      </RNHostView>
    </Group>
  );
}
