# Outline Nav (Expo)

An iPad and iPhone Duo app that browses four Confluence-style spaces. It is the Expo SDK 58 version of the native SwiftUI `ipad-outline-nav` sample. It is iOS only, and its data is mock data.

| Part | Built with | Code |
| --- | --- | --- |
| Tabs and the push | React Native Screens, through Expo Router | `src/app` |
| Each tab's list | React Native | `src/components/item-list.tsx` |
| Split view, for any content | Expo UI `NavigationSplitView` and `NavigationStack` | `src/split` |
| The screen that fills the split view | | `src/outline/outline-screen.tsx` |
| Detail | React Native, hosted in the split view | `src/components/item-detail.tsx` |
| Outline, choice 1 | React Native | `src/outline/react-native-outline.tsx` |
| Outline, choice 2 | Expo UI `List` | `src/outline/expo-ui-outline.tsx` |

The menu above the outline switches between the two outlines. Both use the state in `src/outline/outline-state.ts`, so the selection and the open folders stay the same.

The detail is a stack of pages. A tap on a page in the outline, or in another page's Contains list, pushes it. The outline selects the page on top, opens the folders above it and scrolls to it.

`modules/split-view-modifiers` is a local Expo module with the SwiftUI modifiers that Expo UI 58 does not have.

## Use the split view

`AdaptiveSplitView` knows nothing about outlines or pages. It has a slot for each column and for the toolbar buttons and menus:

```tsx
const [stack, setStack] = useState(['inbox']);
const [compactColumn, setCompactColumn] = useState<CompactColumn>('detail');

function open(id: string) {
  setStack([...stack, id]);
  setCompactColumn('detail');
}

<AdaptiveSplitView
  sidebarTitle="Mail"
  sidebar={
    <ReactNativeColumn>
      <Mailboxes onOpen={open} />
    </ReactNativeColumn>
  }
  sidebarTrailing={[<SortMenu key="sort" />]}
  detail={
    <DetailStack
      stack={stack}
      onStackChange={setStack}
      renderScreen={(id) => (
        <DetailScreen
          title={titleOf(id)}
          trailing={[<IconButton key="reply" label="Reply" icon="arrowshape.turn.up.left" onPress={reply} />]}
        >
          <ReactNativeColumn>
            <Message id={id} onOpen={open} />
          </ReactNativeColumn>
        </DetailScreen>
      )}
    />
  }
  compactColumn={compactColumn}
  onCompactColumnChange={setCompactColumn}
  onHome={() => router.back()}
/>;
```

| `AdaptiveSplitView` prop | What it does |
| --- | --- |
| `sidebar`, `sidebarTitle` | The left column and its title |
| `sidebarLeading`, `sidebarTrailing` | Toolbar buttons and menus, from left to right |
| `detail` | A `DetailStack`, or one `DetailScreen` if nothing is pushed |
| `compactColumn`, `onCompactColumnChange` | The column that a narrow window shows. Set it to `detail` when the user opens something |
| `layout` | `automatic`, `balanced` (side by side) or `prominentDetail` (over the detail) |
| `isResizable`, `maxSidebarWidth` | Whether the sidebar can be dragged past half of the window, and its widest width in points |
| `showsSidebarToggle` | On by default |
| `onHome` | Shows a Home button. The button moves to the detail while the sidebar is hidden, and so does the toggle |

While the sidebar is hidden, a pushed page's toolbar reads Home, sidebar toggle, Back, and then the page's own `leading` buttons. The system would put Back first, so `DetailScreen` hides it and shows its own. Like the system's, a tap goes back one page, a long press lists the earlier pages, and the swipe back works. With the sidebar open, and in a narrow window, the system's Back button shows.

Each slot takes an Expo UI view. Put a React Native view in a `ReactNativeColumn`. `useSplitView()` tells a view in a slot whether the window shows one column.

If the sidebar is an Expo UI `List`, don't give it a `selection`: SwiftUI empties the detail's stack each time that changes. Mark the row with the `rowSelection` modifier instead, as `src/outline/expo-ui-outline.tsx` does.

## Run

The app has a local native module, so Expo Go can't run it. You need Xcode 27.

```sh
npm install
npm run ios
```

`npm run typecheck` and `npm run lint` check the code.
