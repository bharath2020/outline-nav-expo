import SwiftUI

/// What every form of the outline shares, so that it looks the same after a
/// window resize, a fold, or a change of style replaces one form with another.
struct OutlineState {
    var selection: Item.ID?
    var expanded: Set<Item.ID>
    /// How far the outline is scrolled from its top leading corner.
    var scrollOffset = CGPoint.zero

    init(items: [Item], selection: Item.ID) {
        self.selection = selection
        expanded = Set(items.ancestorIDs(ofID: selection) ?? [])
    }

    /// Reads and writes as a member of `expanded`, for use as a binding.
    subscript(isExpanded id: Item.ID) -> Bool {
        get { expanded.contains(id) }
        set {
            if newValue { expanded.insert(id) } else { expanded.remove(id) }
        }
    }

    /// The IDs of the rows that the outline shows, from the top down.
    func visibleIDs(in items: [Item]) -> [Item.ID] {
        items.flatMap { item in
            [item.id] + (expanded.contains(item.id) ? visibleIDs(in: item.children ?? []) : [])
        }
    }
}

extension View {
    /// Reports how far the content is from its top leading corner when the user stops scrolling.
    func onScrollEnd(_ action: @escaping (CGPoint) -> Void) -> some View {
        onScrollPhaseChange { oldPhase, phase, context in
            // A new scroll view starts by reporting that it is idle.
            guard oldPhase != .idle, phase == .idle else { return }
            let geometry = context.geometry
            action(CGPoint(
                x: geometry.contentOffset.x + geometry.contentInsets.leading,
                y: geometry.contentOffset.y + geometry.contentInsets.top
            ))
        }
    }
}
