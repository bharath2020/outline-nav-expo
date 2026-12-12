import ExpoModulesCore
import ExpoUI
import SwiftUI

/// Adds two SwiftUI toolbar modifiers that @expo/ui 58 does not have to its registry, so that any
/// @expo/ui view can take them in `modifiers`.
public class OutlineToolbarModule: Module {
  public func definition() -> ModuleDefinition {
    Name("OutlineToolbar")

    OnCreate {
      ViewModifierRegistry.register("removeSidebarToggle") { _, _, _ in
        RemoveSidebarToggle()
      }
      ViewModifierRegistry.register("toolbarSpacer") { params, _, _ in
        FixedToolbarSpacer(isLeading: params["placement"] as? String == "topBarLeading")
      }
    }

    OnDestroy {
      ViewModifierRegistry.unregister("removeSidebarToggle")
      ViewModifierRegistry.unregister("toolbarSpacer")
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
