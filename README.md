# Outline Nav

This repository has two versions of the same app:

- **Expo**: the Expo SDK 58 version, in the root folder. This README describes it.
- **Native**: the SwiftUI version, in [`native`](native). See its [README](native/README.md).

## Expo version

An iPad and iPhone Duo app that browses four Confluence-style spaces. It is iOS only, and its data is mock data.

| Part | Built with | Code |
| --- | --- | --- |
| Tabs and the push | React Native Screens, through Expo Router | `src/app` |
| Each tab's list | React Native | `src/components/item-list.tsx` |
| Split view, for any content | Expo UI `NavigationSplitView` and `NavigationStack` | `modules/adaptive-split-view` |
| The outline screen, in the split view | | `src/outline/outline-screen.tsx` |
| The mail example, in the same split view | React Native | `src/mail/mail-screen.tsx` |
| Detail | React Native, hosted in the split view | `src/components/item-detail.tsx` |
| Outline, choice 1 | React Native | `src/outline/react-native-outline.tsx` |
| Outline, choice 2 | Expo UI `List` | `src/outline/expo-ui-outline.tsx` |

The menu above the outline switches between the two outlines. Both use the state in `src/outline/outline-state.ts`, so the selection and the open folders stay the same.

The detail is a stack of pages. A tap on a page in the outline, or in another page's Contains list, pushes it. The outline selects the page on top, opens the folders above it and scrolls to it.

The mail example opens from the bottom of the Engineering tab, or with `outlinenavexpo://mail`. It has a React Native list on the left, one message on the right without a stack, and other bar items.

## Use the split view in another app

`modules/adaptive-split-view` is a component that knows nothing about outlines or mail. Its [README](modules/adaptive-split-view/README.md) has the two ways to take it into another Expo SDK 58 app, a minimal example and the props.

It is in `modules` because Expo links every native module there without an install step, here and in an app that copies the folder. It is named after the component that it exports. `tsconfig.json` maps the name `adaptive-split-view` to the folder's `index.ts`, so the import looks the same in this app and in others.

## Run

The split view has Swift code, so Expo Go can't run it. You need Xcode 27.

```sh
npm install
npm run ios
```

`npm run typecheck` and `npm run lint` check the code.
