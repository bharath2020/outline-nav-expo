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
      ViewModifierRegistry.register("onHorizontalSizeClassChange") { _, _, sendEvent in
        HorizontalSizeClassObserver(sendEvent: sendEvent)
      }
    }

    OnDestroy {
      ViewModifierRegistry.unregister("removeSidebarToggle")
      ViewModifierRegistry.unregister("toolbarSpacer")
      ViewModifierRegistry.unregister("onHorizontalSizeClassChange")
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
