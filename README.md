# Outline Nav (Expo)

An iPad and iPhone Duo app that browses four Confluence-style spaces. It is the Expo SDK 58 version of the native SwiftUI `ipad-outline-nav` sample. It is iOS only, and its data is mock data.

| Part | Built with | Code |
| --- | --- | --- |
| Tabs and the push | React Native Screens, through Expo Router | `src/app` |
| Each tab's list | React Native | `src/components/item-list.tsx` |
| Outline and detail columns | Expo UI `NavigationSplitView` | `src/outline/outline-screen.tsx` |
| Detail | React Native, hosted in the split view | `src/components/item-detail.tsx` |
| Outline, choice 1 | React Native | `src/outline/react-native-outline.tsx` |
| Outline, choice 2 | Expo UI `List` | `src/outline/expo-ui-outline.tsx` |

The menu above the outline switches between the two outlines. Both use the state in `src/outline/outline-state.ts`, so the selection and the open folders stay the same.

`modules/split-view-modifiers` is a local Expo module with the SwiftUI modifiers that Expo UI 58 does not have.

## Run

The app has a local native module, so Expo Go can't run it. You need Xcode 27.

```sh
npm install
npm run ios
```

`npm run typecheck` and `npm run lint` check the code.
