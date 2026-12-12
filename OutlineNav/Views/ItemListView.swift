import SwiftUI

/// The content of one tab: the top-level items of a topic.
struct ItemListView: View {
    let topic: Topic

    var body: some View {
        List {
            Section("\(topic.title) (\(topic.key))") {
                ForEach(topic.items) { item in
                    NavigationLink(value: OutlineRoute(topic: topic, itemID: item.id)) {
                        Label {
                            Text(item.title)
                            Text(item.summary)
                        } icon: {
                            Image(systemName: item.symbol)
                        }
                    }
                }
            }
            .headerProminence(.increased)
        }
    }
}
