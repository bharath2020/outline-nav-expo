import SwiftUI

/// The stock outline, for the narrow layout and the resizable style.
///
/// It uses `DisclosureGroup` because `List(_:children:)` keeps to itself which
/// items are expanded.
struct OutlineList: View {
    let items: [Item]
    @Binding var state: OutlineState
    /// Whether the list is still where `restoreScroll` put it.
    @State private var isRestoring = true

    var body: some View {
        ScrollViewReader { proxy in
            List(selection: $state.selection) {
                ForEach(items) { item in
                    OutlineListBranch(item: item, state: $state)
                }
            }
            .listStyle(.sidebar)
            .onAppear { restoreScroll(with: proxy) }
            .onScrollEnd { offset in
                state.scrollOffset.y = offset.y
                isRestoring = false
            }
        }
    }

    /// Puts the row that was at the top back there. A list can scroll only to a row, not to an offset.
    private func restoreScroll(with proxy: ScrollViewProxy) {
        guard isRestoring, state.scrollOffset.y > 0 else { return }
        let ids = state.visibleIDs(in: items)
        let row = Int((state.scrollOffset.y / OutlineMetrics.rowHeight).rounded())
        proxy.scrollTo(ids[min(row, ids.count - 1)], anchor: .top)
    }
}

private struct OutlineListBranch: View {
    let item: Item
    @Binding var state: OutlineState

    var body: some View {
        if let children = item.children {
            DisclosureGroup(isExpanded: $state[isExpanded: item.id]) {
                ForEach(children) { child in
                    OutlineListBranch(item: child, state: $state)
                }
            } label: {
                label
            }
        } else {
            label
        }
    }

    private var label: some View {
        Label(item.title, systemImage: item.symbol)
            .lineLimit(1)
            .tag(item.id)
    }
}
