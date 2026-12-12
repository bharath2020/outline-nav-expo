import { createModifier, type ModifierConfig } from '@expo/ui/swift-ui/modifiers';
import { requireNativeModule } from 'expo';

// Loads the native module, which registers the modifiers below with @expo/ui.
requireNativeModule('SplitViewModifiers');

/** SwiftUI's `toolbar(removing: .sidebarToggle)`. Use it on a split view's sidebar column. */
export const removeSidebarToggle = () => createModifier('removeSidebarToggle');

/** A SwiftUI `ToolbarSpacer(.fixed)`, which splits the items of one placement into two groups. */
export const toolbarSpacer = (placement: 'topBarLeading' | 'topBarTrailing') =>
  createModifier('toolbarSpacer', { placement });

/**
 * An invisible item at the left end of the toolbar, for a place where a pushed screen has a button.
 * Without it, that button grows out of the one next to it, which blurs and moves for a moment.
 */
export const emptyToolbarItem = () => createModifier('emptyToolbarItem');

/**
 * SwiftUI's `navigationBarBackButtonHidden`. Unlike that, it keeps the swipe back working. Put it
 * on each screen of a stack, also with `false`, because the screens share the swipe.
 */
export const hideBackButton = (isHidden: boolean) => createModifier('hideBackButton', { isHidden });

/**
 * Reports SwiftUI's `horizontalSizeClass`, when the view appears and on each change. While it is
 * compact, a split view shows one column at a time. The window's width can't tell: an iPhone Duo is
 * compact at 678 points (folded, landscape) and regular at 669 points (unfolded, portrait).
 * A split view's own events for the same change always arrive first.
 */
export const onHorizontalSizeClassChange = (
  listener: (isCompact: boolean) => void,
): ModifierConfig => ({
  ...createModifier('onHorizontalSizeClassChange'),
  eventListener: ({ isCompact }: { isCompact: boolean }) => listener(isCompact),
});

/**
 * Scrolls a list to the row with this `id` modifier when the id changes. It also does so when the
 * list appears and when the horizontal size class changes, because a SwiftUI `List` goes back to
 * its top then.
 */
export const keepRowVisible = (id: string) => createModifier('keepRowVisible', { id });

/**
 * Draws a list row as selected, for a `List` without a `selection`. Use it on every row, because a
 * `DisclosureGroup` passes its own on to the rows inside it.
 *
 * The highlight is a capsule. Set `fillsRow` while the split view is compact, because the list then
 * joins its rows into a card. SwiftUI can't tell: its size class for a sidebar is compact in a wide window too.
 */
export const rowSelection = (isSelected: boolean, fillsRow: boolean) =>
  createModifier('rowSelection', { isSelected, fillsRow });
