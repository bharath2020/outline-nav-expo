import ExpoModulesCore
import ExpoUI
import SwiftUI

/// Adds the SwiftUI modifiers that this app's split view needs and @expo/ui 58 does not have to its
/// registry, so that any @expo/ui view can take them in `modifiers`.
public class SplitViewModifiersModule: Module {
  public func definition() -> ModuleDefinition {
    Name("SplitViewModifiers")

    OnCreate {
      ViewModifierRegistry.register("removeSidebarToggle") { _, _, _ in
        RemoveSidebarToggle()
      }
      ViewModifierRegistry.register("toolbarSpacer") { params, _, _ in
        FixedToolbarSpacer(isLeading: params["placement"] as? String == "topBarLeading")
      }
      ViewModifierRegistry.register("emptyToolbarItem") { _, _, _ in
        EmptyToolbarItem()
      }
      ViewModifierRegistry.register("hideBackButton") { params, _, _ in
        HideBackButton(isHidden: params["isHidden"] as? Bool ?? true)
      }
      ViewModifierRegistry.register("onHorizontalSizeClassChange") { _, _, sendEvent in
        HorizontalSizeClassObserver(sendEvent: sendEvent)
      }
      ViewModifierRegistry.register("keepRowVisible") { params, _, _ in
        RowRevealer(id: params["id"] as? String)
      }
      ViewModifierRegistry.register("rowSelection") { params, _, _ in
        RowSelection(
          isSelected: params["isSelected"] as? Bool ?? false,
          fillsRow: params["fillsRow"] as? Bool ?? false
        )
      }
    }

    OnDestroy {
      ViewModifierRegistry.unregister("removeSidebarToggle")
      ViewModifierRegistry.unregister("toolbarSpacer")
      ViewModifierRegistry.unregister("emptyToolbarItem")
      ViewModifierRegistry.unregister("hideBackButton")
      ViewModifierRegistry.unregister("onHorizontalSizeClassChange")
      ViewModifierRegistry.unregister("keepRowVisible")
      ViewModifierRegistry.unregister("rowSelection")
    }
  }
}

private struct RemoveSidebarToggle: ViewModifier {
  func body(content: Content) -> some View {
    if #available(iOS 17.0, *) {
      content.toolbar(removing: .sidebarToggle)
    } else {
      content
    }
  }
}

private struct FixedToolbarSpacer: ViewModifier {
  let isLeading: Bool

  func body(content: Content) -> some View {
    // Before iOS 26, toolbar items have no shared background to split.
    if #available(iOS 26.0, *) {
      content.toolbar {
        ToolbarSpacer(.fixed, placement: isLeading ? .topBarLeading : .topBarTrailing)
      }
    } else {
      content
    }
  }
}

private struct EmptyToolbarItem: ViewModifier {
  func body(content: Content) -> some View {
    // Only the glass of iOS 26 grows out of the item next to it.
    if #available(iOS 26.0, *) {
      content.toolbar {
        ToolbarItem(placement: .topBarLeading) {
          Color.clear
            .frame(width: 44, height: 44)
            .accessibilityHidden(true)
        }
        .sharedBackgroundVisibility(.hidden)
      }
    } else {
      content
    }
  }
}

private struct HideBackButton: ViewModifier {
  let isHidden: Bool

  func body(content: Content) -> some View {
    content
      .navigationBarBackButtonHidden(isHidden)
      .background(BackSwipeKeeper(isActive: isHidden))
  }
}

private struct HorizontalSizeClassObserver: ViewModifier {
  let sendEvent: EventDispatcher
  @Environment(\.horizontalSizeClass) private var sizeClass

  func body(content: Content) -> some View {
    content
      .onAppear { send(sizeClass) }
      .onChange(of: sizeClass) { send($0) }
  }

  private func send(_ sizeClass: UserInterfaceSizeClass?) {
    // Sent after the current update, so that it follows the events the split view sends in it.
    DispatchQueue.main.async {
      // @expo/ui routes the event to the listener of the modifier with this name.
      sendEvent(["onHorizontalSizeClassChange": ["isCompact": sizeClass == .compact]])
    }
  }
}

private struct RowRevealer: ViewModifier {
  let id: String?
  @Environment(\.horizontalSizeClass) private var sizeClass

  func body(content: Content) -> some View {
    ScrollViewReader { proxy in
      content
        .onAppear { reveal(id, with: proxy) }
        .onChange(of: sizeClass) { _ in reveal(id, with: proxy) }
        .onChange(of: id) { reveal($0, with: proxy) }
    }
  }

  private func reveal(_ id: String?, with proxy: ScrollViewProxy) {
    // Waits until the list has its rows. Without an anchor, a row that is in view stays put.
    DispatchQueue.main.async { proxy.scrollTo(id) }
  }
}

private struct RowSelection: ViewModifier {
  let isSelected: Bool
  let fillsRow: Bool

  @ViewBuilder
  func body(content: Content) -> some View {
    if fillsRow {
      // Without a selection, the row keeps the list's own background: a part of the card.
      content.listRowBackground(isSelected ? Color(.systemGray4) : nil)
    } else {
      // Always there, because the list doesn't add a background while its column is hidden.
      content.listRowBackground(Capsule().fill(isSelected ? Color(.systemFill) : .clear))
    }
  }
}
