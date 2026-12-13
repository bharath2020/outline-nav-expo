import ObjectiveC
import SwiftUI

/// Keeps the swipe back working on a screen that hides the system's Back button, where UIKit turns
/// it off. UIKit does that in the delegate of its two gestures, the swipe from the edge and the one
/// from anywhere in the content, so they get another delegate while the button is hidden.
struct BackSwipeKeeper: UIViewControllerRepresentable {
  let isActive: Bool

  func makeUIViewController(context: Context) -> Controller { Controller() }

  func updateUIViewController(_ controller: Controller, context: Context) {
    controller.isActive = isActive
  }

  final class Controller: UIViewController {
    var isActive = false {
      didSet { if isOnScreen { updateDelegate() } }
    }
    private var isOnScreen = false

    // All screens of a stack share the gestures, so the one on top decides. After a canceled swipe
    // this is called again for the screen that stays.
    override func viewDidAppear(_ animated: Bool) {
      super.viewDidAppear(animated)
      isOnScreen = true
      updateDelegate()
    }

    override func viewDidDisappear(_ animated: Bool) {
      super.viewDidDisappear(animated)
      isOnScreen = false
    }

    private func updateDelegate() {
      guard let navigationController else { return }
      BackSwipeDelegate.set(isActive, for: navigationController)
    }
  }
}

private final class BackSwipeDelegate: NSObject, UIGestureRecognizerDelegate {
  private static var key: UInt8 = 0

  private weak var navigationController: UINavigationController?
  private weak var systemDelegate: UIGestureRecognizerDelegate?

  static func set(_ isActive: Bool, for navigationController: UINavigationController) {
    var gestures = [navigationController.interactivePopGestureRecognizer]
    if #available(iOS 26.0, *) {
      gestures.append(navigationController.interactiveContentPopGestureRecognizer)
    }
    for gesture in gestures.compactMap({ $0 }) {
      let current = gesture.delegate as? BackSwipeDelegate
      if isActive, current == nil {
        let delegate = BackSwipeDelegate()
        delegate.navigationController = navigationController
        delegate.systemDelegate = gesture.delegate
        // The gesture doesn't retain its delegate.
        objc_setAssociatedObject(gesture, &key, delegate, .OBJC_ASSOCIATION_RETAIN)
        gesture.delegate = delegate
      } else if !isActive, let current {
        gesture.delegate = current.systemDelegate
        objc_setAssociatedObject(gesture, &key, nil, .OBJC_ASSOCIATION_RETAIN)
      }
    }
  }

  func gestureRecognizerShouldBegin(_ gesture: UIGestureRecognizer) -> Bool {
    guard let navigationController else { return false }
    return navigationController.viewControllers.count > 1
      && navigationController.transitionCoordinator == nil
  }
}
