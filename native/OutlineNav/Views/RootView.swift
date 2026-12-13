import SwiftUI

/// The `NavigationStack` is outside the `TabView`, so a pushed screen covers
/// the tab bar or sidebar too. The `TabView` stays alive below it, so Back
/// returns to the same tab and list position.
struct RootView: View {
    @State private var selectedTopic = Topic.engineering
    /// Read here because a screen covered by a push doesn't see window size changes.
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass

    private var isRegular: Bool { horizontalSizeClass == .regular }

    var body: some View {
        NavigationStack {
            TabView(selection: $selectedTopic) {
                ForEach(Topic.allCases) { topic in
                    Tab(topic.title, systemImage: topic.symbol, value: topic) {
                        ItemListView(topic: topic, showsHeader: isRegular)
                    }
                }
            }
            .tabViewStyle(.sidebarAdaptable)
            .navigationTitle(selectedTopic.title)
            .navigationSubtitle(selectedTopic.key)
            .navigationBarTitleDisplayMode(.inline)
            // In regular width this bar would push the tab bar or sidebar down,
            // so the list shows the title instead.
            .toolbarVisibility(isRegular ? .hidden : .visible, for: .navigationBar)
            .navigationDestination(for: OutlineRoute.self) { route in
                OutlineScreen(route: route, isRegular: isRegular)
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
