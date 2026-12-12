import {
  Button,
  Capsule,
  Group,
  Host,
  NavigationSplitView,
  Overlay,
  RNHostView,
  Toolbar,
  ToolbarItem,
  type NavigationSplitViewColumn,
  type NavigationSplitViewVisibility,
} from '@expo/ui/swift-ui';
import {
  accessibilityHidden,
  background,
  foregroundStyle,
  frame,
  ignoreSafeArea,
  labelStyle,
  navigationBarTitleDisplayMode,
  navigationSplitViewColumnWidth,
  navigationSplitViewStyle,
  navigationTitle,
  padding,
} from '@expo/ui/swift-ui/modifiers';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { PlatformColor } from 'react-native';

import { ItemDetail } from '@/components/item-detail';
import { pathTo } from '@/data/items';
import { spaces, type SpaceId } from '@/data/spaces';
import {
  onHorizontalSizeClassChange,
  removeSidebarToggle,
  toolbarSpacer,
} from '../../modules/split-view-modifiers';

import { ExpoUIOutline } from './expo-ui-outline';
import { OutlineMenu } from './outline-menu';
import { useOutlineOptions } from './outline-options';
import { useOutlineState } from './outline-state';
import { ReactNativeOutline } from './react-native-outline';

type OutlineScreenProps = { spaceId: SpaceId; initialItemId: string };

/**
 * The pushed, full-window screen: a space's outline and the selected item's detail, in the columns
 * of a SwiftUI `NavigationSplitView`. In a narrow window the split view shows one column at a time.
 */
export function OutlineScreen({ spaceId, initialItemId }: OutlineScreenProps) {
  const space = spaces[spaceId];
  const outline = useOutlineState(space.items, initialItemId);
  const [options, changeOptions] = useOutlineOptions();
  const {
    isCompact,
    changeSizeClass,
    visibility,
    setVisibility,
    requestVisibility,
    compactColumn,
    setCompactColumn,
  } = useColumns();

  const selectedItem = pathTo(outline.selection, space.items)?.at(-1);
  const isOutlineHidden = !isCompact && visibility === 'detailOnly';
  const scrollsSideways = options.engine === 'react-native' && options.style === 'scrolling';

  // Over the detail, the column has a fixed width.
  const isResizable = !isCompact && !scrollsSideways && options.layout !== 'prominentDetail';

  const homeButton = <IconButton label="Home" icon="house" onPress={() => router.back()} />;
  const sidebarToggle = (
    <IconButton
      label="Toggle Sidebar"
      icon="sidebar.leading"
      onPress={() => setVisibility(isOutlineHidden ? 'all' : 'detailOnly')}
    />
  );
  const state = {
    ...outline,
    select: (id: string) => {
      outline.select(id);
      setCompactColumn('detail');
    },
  };

  return (
    <Host style={{ flex: 1 }} ignoreSafeArea="all">
      <NavigationSplitView
        columnVisibility={visibility}
        onColumnVisibilityChange={requestVisibility}
        preferredCompactColumn={compactColumn}
        onPreferredCompactColumnChange={setCompactColumn}
        modifiers={[
          navigationSplitViewStyle(options.layout),
          onHorizontalSizeClassChange(changeSizeClass),
        ]}
      >
        <NavigationSplitView.Sidebar>
          <Toolbar
            modifiers={[
              navigationTitle(space.title),
              navigationBarTitleDisplayMode('inline'),
              removeSidebarToggle(),
              // 400 points is also the system's default limit.
              navigationSplitViewColumnWidth({
                min: 280,
                ideal: 380,
                max: scrollsSideways ? 400 : 900,
              }),
            ]}
          >
            <Overlay alignment="trailing">
              {options.engine === 'expo-ui' ? (
                <ExpoUIOutline items={space.items} state={state} />
              ) : (
                <Group modifiers={[ignoreSafeArea({ edges: 'vertical' })]}>
                  <RNHostView>
                    <ReactNativeOutline
                      items={space.items}
                      state={state}
                      scrollsSideways={scrollsSideways}
                    />
                  </RNHostView>
                </Group>
              )}
              {isResizable && (
                <Overlay.Content>
                  <ColumnGrip />
                </Overlay.Content>
              )}
            </Overlay>
            <Toolbar.Content>
              <ToolbarItem placement="topBarLeading">{homeButton}</ToolbarItem>
              {/* `Toolbar` adds each item before the previous one, so the last one comes first. */}
              {!isCompact && <ToolbarItem placement="topBarTrailing">{sidebarToggle}</ToolbarItem>}
              <ToolbarItem placement="topBarTrailing">
                <OutlineMenu options={options} onChange={changeOptions} />
              </ToolbarItem>
            </Toolbar.Content>
          </Toolbar>
        </NavigationSplitView.Sidebar>
        <NavigationSplitView.Detail>
          {/* Home and the sidebar toggle move here while the outline is hidden. Two toolbars, because
              the spacer that separates the buttons is a modifier, so it can only go between them. */}
          <Toolbar modifiers={[navigationSplitViewColumnWidth({ min: 320, ideal: 600 })]}>
            <Toolbar modifiers={isOutlineHidden ? [toolbarSpacer('topBarLeading')] : []}>
              <Group
                modifiers={[
                  ignoreSafeArea({ edges: 'vertical' }),
                  // Unlike the hosted view, it extends below the sidebar and the Duo's side bar.
                  background(PlatformColor('systemGroupedBackground')),
                ]}
              >
                <RNHostView>
                  <>{selectedItem && <ItemDetail item={selectedItem} />}</>
                </RNHostView>
              </Group>
              {isOutlineHidden && (
                <Toolbar.Content>
                  <ToolbarItem placement="topBarLeading">{sidebarToggle}</ToolbarItem>
                </Toolbar.Content>
              )}
            </Toolbar>
            {isOutlineHidden && (
              <Toolbar.Content>
                <ToolbarItem placement="topBarLeading">{homeButton}</ToolbarItem>
              </Toolbar.Content>
            )}
          </Toolbar>
        </NavigationSplitView.Detail>
      </NavigationSplitView>
    </Host>
  );
}

/**
 * Which columns the split view shows. Folding the window must not hide the outline.
 *
 * As the window folds or unfolds, SwiftUI hides the outline and shows it again. @expo/ui compares
 * each of these changes with a prop that JavaScript has not updated yet, so only the first arrives
 * and the outline would stay hidden. The size class event always follows it, so a requested change
 * waits a moment and is dropped when the size class changes.
 */
function useColumns() {
  const [isCompact, setIsCompact] = useState(false);
  const [visibility, setVisibility] = useState<NavigationSplitViewVisibility>('all');
  const [compactColumn, setCompactColumn] = useState<NavigationSplitViewColumn>('detail');
  const [requested, requestVisibility] = useState<NavigationSplitViewVisibility>();

  useEffect(() => {
    if (!requested) return;
    const timer = setTimeout(() => {
      setVisibility(requested);
      requestVisibility(undefined);
    }, 100);
    return () => clearTimeout(timer);
  }, [requested]);

  const changeSizeClass = (value: boolean) => {
    // The first event only reports the current size class.
    if (value === isCompact) return;
    requestVisibility(undefined);
    setIsCompact(value);
    // The split view starts at the detail each time it becomes compact. If this still said
    // otherwise, the detail's toolbar would stay empty after a few folds.
    if (!value) setCompactColumn('detail');
  };
  return {
    isCompact,
    changeSizeClass,
    visibility,
    setVisibility,
    requestVisibility,
    compactColumn,
    setCompactColumn,
  };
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

type IconButtonProps = {
  label: string;
  icon: 'house' | 'sidebar.leading';
  onPress: () => void;
};

/** A toolbar button whose label is for VoiceOver only. */
function IconButton({ label, icon, onPress }: IconButtonProps) {
  return (
    <Button
      label={label}
      systemImage={icon}
      onPress={onPress}
      modifiers={[labelStyle('iconOnly')]}
    />
  );
}
