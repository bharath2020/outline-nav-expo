# AdaptiveSplitView

A left and a right pane, each with its own bar button items, for an Expo SDK 58 app on iPad and iPhone. It is a SwiftUI `NavigationSplitView` through `@expo/ui`. A narrow window shows one pane at a time, and an iPhone Duo keeps its state when it folds and unfolds. iOS only.

## Take it into another app

This folder is all you need. It imports only `expo`, `@expo/ui`, `react`, `react-native` and `react-native-safe-area-context`. It has Swift code, so Expo Go can't run it.

```sh
npx expo install @expo/ui react-native-safe-area-context
```

Then take one of these two ways.

**Copy the folder** to `modules/adaptive-split-view` in your app. Expo links everything in `modules`, so there is nothing to install. To import it by name, add this to `tsconfig.json`:

```json
"compilerOptions": {
  "paths": { "adaptive-split-view": ["./modules/adaptive-split-view"] }
}
```

**Or install it by path.** `--install-links` copies the folder into `node_modules`. Without it, npm makes a link, and the component then finds the `react` of the app that it came from. Run the command again when the component changes.

```sh
npm install --install-links ../outline-nav-expo/modules/adaptive-split-view
```

Build the app again after either way: `npx expo run:ios`.

## Example

```tsx
import { AdaptiveSplitView, Pane, type CompactPane } from 'adaptive-split-view';
import { useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';

const notes = ['Groceries', 'Packing list', 'Book ideas'];

export default function App() {
  const [note, setNote] = useState(notes[0]);
  const [isPinned, setIsPinned] = useState(false);
  const [compactPane, setCompactPane] = useState<CompactPane>('left');

  function open(name: string) {
    setNote(name);
    setCompactPane('right');
  }

  return (
    <AdaptiveSplitView
      left={
        <Pane title="Notes">
          <ScrollView contentInsetAdjustmentBehavior="automatic">
            {notes.map((name) => (
              <Button key={name} title={name} onPress={() => open(name)} />
            ))}
          </ScrollView>
        </Pane>
      }
      right={
        <Pane
          title={note}
          trailing={[
            {
              id: 'pin',
              label: isPinned ? 'Unpin' : 'Pin',
              icon: isPinned ? 'pin.fill' : 'pin',
              onPress: () => setIsPinned(!isPinned),
            },
          ]}
        >
          <ScrollView contentInsetAdjustmentBehavior="automatic">
            <Text>{note}</Text>
          </ScrollView>
        </Pane>
      }
      compactPane={compactPane}
      onCompactPaneChange={setCompactPane}
    />
  );
}
```

The panes run under their bars. `contentInsetAdjustmentBehavior="automatic"` keeps a `ScrollView` clear of them, and `useSafeAreaInsets` gives a pane's own insets to any other view.

## `AdaptiveSplitView`

| Prop | What it does |
| --- | --- |
| `left` | A `Pane` |
| `right` | A `Pane`, or a `PaneStack` if the user can push pages |
| `compactPane`, `onCompactPaneChange` | The pane that a narrow window shows, `left` or `right`. Set it to `right` when the user opens something |
| `layout` | `automatic` (default), `balanced` (side by side) or `prominentDetail` (the left pane over the right one) |
| `isResizable` | Whether the left pane can be dragged past half of the window. Off by default |
| `maxLeftWidth` | The left pane's widest width in points. 400 by default, or 900 if it is resizable |
| `showsSidebarToggle` | Whether there is a button that hides the left pane. On by default |
| `onHome` | Shows a Home button when set |

While the left pane is hidden, Home and the toggle move to the right pane's bar.

## `Pane`

| Prop | What it does |
| --- | --- |
| `title` | The left pane's bar shows it. For a page of a stack, it is the name in the Back button's list |
| `children` | A React Native view, or an Expo UI view with the `kind` below |
| `kind` | `react-native` (default) or `expo-ui`. React can't tell the two apart, so the pane has to be told. An Expo UI view without it crashes the app |
| `leading`, `trailing` | Bar items, from left to right |
| `backgroundColor` | For a React Native view. Unlike the view's own background, it also fills the area behind the other pane and the bars |

A component of yours can return the `Pane`. Its state can then drive the bar items.

## Bar items

```tsx
trailing={[
  { id: 'reply', label: 'Reply', icon: 'arrowshape.turn.up.left', onPress: reply, disabled: isSending },
  {
    id: 'sort',
    label: 'Sort',
    icon: 'arrow.up.arrow.down',
    menu: [
      { id: 'refresh', label: 'Refresh', icon: 'arrow.clockwise', onPress: refresh },
      {
        id: 'order',
        title: 'Order',
        items: [
          { id: 'date', label: 'Date', checked: order === 'date', onPress: () => setOrder('date') },
          { id: 'name', label: 'Name', checked: order === 'name', onPress: () => setOrder('name') },
        ],
      },
    ],
  },
  { id: 'edit', label: 'Edit Message', element: <Button label="Edit" onPress={edit} /> },
]}
```

| Field | What it does |
| --- | --- |
| `id` | Unique among the items at the same end of the bar |
| `label` | Required. VoiceOver reads it, because the bar shows only the icon |
| `icon` | An SF Symbol |
| `onPress` | Called on a tap. In an item with a `menu` it is optional: a tap then calls it, and a long press opens the menu |
| `disabled` | Dims the item |
| `menu` | Menu items, and sections of them with a `title`. An item with `checked` is a choice with a checkmark |
| `element` | In place of `icon`, `onPress` and `menu`: one Expo UI view, for what plain items can't do |

Pass other items to change them at run time.

## `PaneStack`

A native navigation stack for the right side.

```tsx
right={
  <PaneStack
    stack={stack} // ['inbox', 'message-4']
    onStackChange={setStack}
    renderPage={(id) => (
      <Pane title={titleOf(id)} trailing={itemsOf(id)}>
        <Message id={id} onOpen={(next) => setStack([...stack, next])} />
      </Pane>
    )}
  />
}
```

| Prop | What it does |
| --- | --- |
| `stack` | The ids of the pages, from the root to the top one. Add one to push |
| `onStackChange` | Called with the remaining ids when the user goes back |
| `renderPage` | Returns the `Pane` for an id |

A page keeps its state after the user goes back, until another page is pushed. Open the same page again before that, and it is as the user left it.

While the left pane is hidden, a pushed page's bar reads Home, sidebar toggle, Back, and then the page's own `leading` items. The system would put Back first, so the page hides it and shows its own. Like the system's, a tap goes back one page, a long press lists the earlier pages, and the swipe back works. With the left pane open, and in a narrow window, the system's Back button shows.

## For the views in a pane

- `useSplitView()` returns `isCompact` (the window shows one pane) and `isLeftHidden`.
- `rowSelection(isSelected, fillsRow)` and `keepRowVisible(id)` are modifiers for an Expo UI `List` in the left pane. Use them in place of the list's own `selection`: SwiftUI empties the right pane's stack each time that changes. Pass `isCompact` as `fillsRow`. `src/outline/expo-ui-outline.tsx` in the Outline Nav app shows both.
