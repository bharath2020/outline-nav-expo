import { router } from 'expo-router';
import { useState } from 'react';
import { PlatformColor } from 'react-native';

import { ItemDetail } from '@/components/item-detail';
import { pathTo } from '@/data/items';
import { spaces, type SpaceId } from '@/data/spaces';
import { AdaptiveSplitView, type CompactColumn } from '@/split/adaptive-split-view';
import { DetailScreen } from '@/split/detail-screen';
import { DetailStack } from '@/split/detail-stack';
import { ReactNativeColumn } from '@/split/react-native-column';

import { ExpoUIOutline } from './expo-ui-outline';
import { OutlineMenu } from './outline-menu';
import { useOutlineOptions } from './outline-options';
import { useOutlineState } from './outline-state';
import { ReactNativeOutline } from './react-native-outline';

type OutlineScreenProps = { spaceId: SpaceId; initialItemId: string };

/** The pushed, full-window screen: a space's outline, and a stack of the pages opened from it. */
export function OutlineScreen({ spaceId, initialItemId }: OutlineScreenProps) {
  const { items, title } = spaces[spaceId];
  const { stack, changeStack, ...outline } = useOutlineState(items, initialItemId);
  const [options, changeOptions] = useOutlineOptions();
  const [compactColumn, setCompactColumn] = useState<CompactColumn>('detail');

  const scrollsSideways = options.engine === 'react-native' && options.style === 'scrolling';
  const state = {
    ...outline,
    open: (id: string) => {
      outline.open(id);
      setCompactColumn('detail');
    },
  };

  return (
    <AdaptiveSplitView
      sidebarTitle={title}
      sidebar={
        options.engine === 'expo-ui' ? (
          <ExpoUIOutline items={items} state={state} />
        ) : (
          <ReactNativeColumn>
            <ReactNativeOutline items={items} state={state} scrollsSideways={scrollsSideways} />
          </ReactNativeColumn>
        )
      }
      sidebarTrailing={[<OutlineMenu key="menu" options={options} onChange={changeOptions} />]}
      detail={
        <DetailStack
          stack={stack}
          onStackChange={changeStack}
          renderScreen={(id) => {
            const item = pathTo(id, items)?.at(-1);
            return (
              <DetailScreen title={item?.title ?? ''}>
                <ReactNativeColumn color={PlatformColor('systemGroupedBackground')}>
                  <>{item && <ItemDetail item={item} onOpen={state.open} />}</>
                </ReactNativeColumn>
              </DetailScreen>
            );
          }}
        />
      }
      compactColumn={compactColumn}
      onCompactColumnChange={setCompactColumn}
      layout={options.layout}
      isResizable={!scrollsSideways}
      onHome={() => router.back()}
    />
  );
}
