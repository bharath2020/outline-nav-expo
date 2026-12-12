import SwiftUI

/// The content of one tab: the top-level items of a topic.
struct ItemListView: View {
    let topic: Topic
    /// Whether the list shows the topic's title, for when there is no navigation bar.
    let showsHeader: Bool

    var body: some View {
        List {
            Section {
                ForEach(topic.items) { item in
                    NavigationLink(value: OutlineRoute(topic: topic, itemID: item.id)) {
                        Label {
                            Text(item.title)
                            Text(item.subtitle)
                        } icon: {
                            Image(systemName: item.symbol)
                        }
                    }
                }
            } header: {
                if showsHeader {
                    Text("\(topic.title) (\(topic.key))")
                }
            }
            .headerProminence(.increased)
        }
    }
}
