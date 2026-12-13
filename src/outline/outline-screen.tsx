import { AdaptiveSplitView, Pane, PaneStack, type CompactPane } from 'adaptive-split-view';
import { router } from 'expo-router';
import { useState } from 'react';
import { PlatformColor } from 'react-native';

import { ItemDetail } from '@/components/item-detail';
import { pathTo } from '@/data/items';
import { spaces, type SpaceId } from '@/data/spaces';

import { ExpoUIOutline } from './expo-ui-outline';
import { outlineMenu } from './outline-menu';
import { useOutlineOptions } from './outline-options';
import { useOutlineState } from './outline-state';
import { ReactNativeOutline } from './react-native-outline';

type OutlineScreenProps = { spaceId: SpaceId; initialItemId: string };

/** The pushed, full-window screen: a space's outline, and a stack of the pages opened from it. */
export function OutlineScreen({ spaceId, initialItemId }: OutlineScreenProps) {
  const { items, title } = spaces[spaceId];
  const { stack, changeStack, ...outline } = useOutlineState(items, initialItemId);
  const [options, changeOptions] = useOutlineOptions();
  const [compactPane, setCompactPane] = useState<CompactPane>('right');

  const scrollsSideways = options.engine === 'react-native' && options.style === 'scrolling';
  const state = {
    ...outline,
    open: (id: string) => {
      outline.open(id);
      setCompactPane('right');
    },
  };

  return (
    <AdaptiveSplitView
      left={
        <Pane title={title} trailing={[outlineMenu(options, changeOptions)]} kind={options.engine}>
          {options.engine === 'expo-ui' ? (
            <ExpoUIOutline items={items} state={state} />
          ) : (
            <ReactNativeOutline items={items} state={state} scrollsSideways={scrollsSideways} />
          )}
        </Pane>
      }
      right={
        <PaneStack
          stack={stack}
          onStackChange={changeStack}
          renderPage={(id) => {
            const item = pathTo(id, items)?.at(-1);
            return (
              <Pane
                title={item?.title ?? ''}
                backgroundColor={PlatformColor('systemGroupedBackground')}
              >
                {item && <ItemDetail item={item} onOpen={state.open} />}
              </Pane>
            );
          }}
        />
      }
      compactPane={compactPane}
      onCompactPaneChange={setCompactPane}
      layout={options.layout}
      isResizable={!scrollsSideways}
      onHome={() => router.back()}
    />
  );
}
