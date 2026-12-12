import SwiftUI

/// The content of one tab: the top-level items of a topic.
struct ItemListView: View {
    let topic: Topic

    var body: some View {
        List {
            Section(topic.title) {
                ForEach(topic.items) { item in
                    NavigationLink(value: OutlineRoute(topic: topic, itemID: item.id)) {
                        ItemRow(item: item)
                    }
                }
            }
            .headerProminence(.increased)
        }
    }
}

private struct ItemRow: View {
    let item: Item

    var body: some View {
        Label {
            VStack(alignment: .leading) {
                Text(item.title)
                Text(item.summary)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
            }
        } icon: {
            Image(systemName: item.symbol)
        }
    }
}
