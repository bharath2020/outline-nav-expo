# Outline Nav

A small native SwiftUI app for iPad and iPhone. It uses mock data only. The
[Expo version](../README.md) of the same app is in the root of this repository.

- Four tabs, each a Confluence-style space of pages and folders (Engineering,
  Product, Design, Team Handbook), in a `TabView` with the
  `.sidebarAdaptable` style. The button at the edge of the tab bar changes it to
  a sidebar and back.
- Each tab shows a list of items. Tap an item to push a screen that covers the
  full window, tab bar or sidebar included.
- The pushed screen shows an outline of the tab's items on the left and the
  selected item's detail on the right. Tap a row to select it. Tap its arrow to
  expand it. Scroll the outline sideways to read deep levels. The Home button
  returns to the same tab.
- The menu next to the sidebar button has two choices, which the app remembers.
  **Outline** selects a list that scrolls sideways, or a list in a column that you
  can drag wider than half the window. A small grip marks the edge to drag.
  **Sidebar** selects how the outline shares the window with the detail:
  automatic, side by side, or over the detail.
- In a narrow window or on an iPhone, the outline and the detail are separate
  screens, each with a Back button. An unfolded iPhone Duo shows them side by side.
- The outline keeps its open items, selection, and scroll position when you change
  its style, resize the window, or fold the iPhone Duo.

## Open and run

You need Xcode 27 or later and an iPad or iPhone simulator or device with
iOS 27.0 or later.

1. Open `native/OutlineNav.xcodeproj`.
2. Select the **OutlineNav** scheme and a simulator.
3. Press **Run** (⌘R).

To run on a real iPad, first select your team in the target's
**Signing & Capabilities** tab, and change the bundle identifier if necessary.

To build from the command line, in the `native` folder:

```sh
xcodebuild -project OutlineNav.xcodeproj -scheme OutlineNav \
  -destination 'generic/platform=iOS Simulator' build
```

## Code

The paths are in `native/OutlineNav`.

| File | Purpose |
| --- | --- |
| `Views/RootView.swift` | `NavigationStack` around the `TabView`, which is what lets a push cover the tabs |
| `Views/ItemListView.swift` | The list in each tab |
| `Views/OutlineScreen.swift` | The pushed screen: a `NavigationSplitView`, or outline then detail in a narrow window |
| `Views/OutlineTree.swift` | The scrolling style's outline, custom because `List` cannot |
| `Views/OutlineList.swift` | The stock outline, for the resizable style and narrow windows |
| `Views/OutlineState.swift` | The open items, selection, and scroll position that the outlines share |
| `Views/ItemDetailView.swift` | Detail for the selected item |
| `Models/` | `Item`, `Topic` (the tabs), and the mock data |
