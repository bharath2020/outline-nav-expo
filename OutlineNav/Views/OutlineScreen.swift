import SwiftUI

/// The pushed, full-window screen: the topic's outline on the left and the
/// selected item's detail on the right.
struct OutlineScreen: View {
    let topic: Topic
    @State private var selection: Item.ID?

    init(route: OutlineRoute) {
        topic = route.topic
        _selection = State(initialValue: route.itemID)
    }

    var body: some View {
        NavigationSplitView {
            List(topic.items, children: \.children, selection: $selection) { item in
                Label(item.title, systemImage: item.symbol)
            }
            .navigationTitle(topic.title)
        } detail: {
            if let selection, let item = topic.items.item(withID: selection) {
                ItemDetailView(item: item)
            } else {
                ContentUnavailableView("Select an Item", systemImage: topic.symbol)
            }
        }
    }
}

#Preview {
    OutlineScreen(route: OutlineRoute(topic: .space, itemID: "inner"))
}
