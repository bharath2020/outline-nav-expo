import SwiftUI

/// The `NavigationStack` is outside the `TabView`, so a pushed screen covers
/// the tab bar or sidebar too. The `TabView` stays alive below it, so Back
/// returns to the same tab and list position.
struct RootView: View {
    @State private var selectedTopic = Topic.space

    var body: some View {
        NavigationStack {
            TabView(selection: $selectedTopic) {
                ForEach(Topic.allCases) { topic in
                    Tab(topic.title, systemImage: topic.symbol, value: topic) {
                        ItemListView(topic: topic)
                    }
                }
            }
            .tabViewStyle(.sidebarAdaptable)
            .navigationTitle(selectedTopic.title) // Names the Back button.
            .toolbarVisibility(.hidden, for: .navigationBar)
            .navigationDestination(for: OutlineRoute.self) { route in
                OutlineScreen(route: route)
            }
        }
    }
}

/// The value that a list row pushes: which outline to show, and what to select first.
struct OutlineRoute: Hashable {
    let topic: Topic
    let itemID: Item.ID
}

#Preview {
    RootView()
}
