import { createModifier } from '@expo/ui/swift-ui/modifiers';
import { requireNativeModule } from 'expo';

// Loads the native module, which registers the modifiers below with @expo/ui.
requireNativeModule('OutlineToolbar');

/** SwiftUI's `toolbar(removing: .sidebarToggle)`. Use it on a split view's sidebar column. */
export const removeSidebarToggle = () => createModifier('removeSidebarToggle');

/** A SwiftUI `ToolbarSpacer(.fixed)`, which splits the items of one placement into two groups. */
export const toolbarSpacer = (placement: 'topBarLeading' | 'topBarTrailing') =>
  createModifier('toolbarSpacer', { placement });
