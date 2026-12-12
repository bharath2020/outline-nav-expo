import SwiftUI

/// The pushed, full-window screen: the topic's outline on the left and the
/// selected item's detail on the right.
struct OutlineScreen: View {
    let topic: Topic
    @State private var selection: Item.ID?
    @State private var columnVisibility = NavigationSplitViewVisibility.all
    @Environment(\.dismiss) private var dismiss

    init(route: OutlineRoute) {
        topic = route.topic
        _selection = State(initialValue: route.itemID)
    }

    var body: some View {
        NavigationSplitView(columnVisibility: $columnVisibility) {
            List(topic.items, children: \.children, selection: $selection) { item in
                Label(item.title, systemImage: item.symbol)
            }
            .listStyle(.sidebar)
            .navigationTitle(topic.title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    BackButton(action: dismiss.callAsFunction)
                }
            }
        } detail: {
            Group {
                if let selection, let item = topic.items.item(withID: selection) {
                    ItemDetailView(item: item)
                } else {
                    ContentUnavailableView("Select an Item", systemImage: topic.symbol)
                }
            }
            .toolbar {
                // The outline's Back button goes away with the outline.
                if columnVisibility == .detailOnly {
                    ToolbarItem(placement: .topBarLeading) {
                        BackButton(action: dismiss.callAsFunction)
                    }
                }
            }
        }
        // The stack's own bar would add a second row above the column bars.
        .toolbarVisibility(.hidden, for: .navigationBar)
    }
}

private struct BackButton: View {
    let action: () -> Void

    var body: some View {
        Button("Back", systemImage: "chevron.backward", action: action)
    }
}

#Preview {
    OutlineScreen(route: OutlineRoute(topic: .space, itemID: "inner"))
}
