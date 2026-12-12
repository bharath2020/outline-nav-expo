import SwiftUI

/// The pushed, full-window screen: a topic's outline and the selected item's detail.
///
/// Regular width shows them side by side. Compact width (a narrow window) pushes
/// the detail on the app's `NavigationStack` instead, because a split view that
/// starts collapsed inside a stack shows a blank screen.
struct OutlineScreen: View {
    let topic: Topic
    let isRegular: Bool
    @State private var selection: Item.ID?

    init(route: OutlineRoute, isRegular: Bool) {
        topic = route.topic
        self.isRegular = isRegular
        _selection = State(initialValue: route.itemID)
    }

    /// The detail to push in compact width. It is `nil` in regular width, so
    /// widening the window pops the detail and keeps the selection.
    private var pushedItemID: Binding<Item.ID?> {
        Binding {
            isRegular ? nil : selection
        } set: { itemID in
            if !isRegular { selection = itemID }
        }
    }

    var body: some View {
        Group {
            if isRegular {
                OutlineSplitView(topic: topic, selection: $selection)
            } else {
                OutlineList(topic: topic, selection: $selection)
            }
        }
        .navigationDestination(item: pushedItemID) { itemID in
            SelectedItemView(topic: topic, itemID: itemID)
        }
    }
}

private struct OutlineSplitView: View {
    let topic: Topic
    @Binding var selection: Item.ID?
    @State private var columnVisibility = NavigationSplitViewVisibility.all
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationSplitView(columnVisibility: $columnVisibility) {
            OutlineList(topic: topic, selection: $selection)
                .toolbar(removing: .sidebarToggle)
                .toolbar {
                    OutlineToolbar(columnVisibility: $columnVisibility, dismiss: dismiss)
                }
        } detail: {
            SelectedItemView(topic: topic, itemID: selection)
                .toolbar {
                    // Takes over from the outline's toolbar while the outline is hidden.
                    if columnVisibility == .detailOnly {
                        OutlineToolbar(columnVisibility: $columnVisibility, dismiss: dismiss)
                    }
                }
        }
        // The stack's own bar would add a second row above the column bars.
        .toolbarVisibility(.hidden, for: .navigationBar)
    }
}

/// Back to the tabs, then the sidebar toggle. The system's own toggle is removed
/// because it always comes before Back when the outline is hidden.
private struct OutlineToolbar: ToolbarContent {
    @Binding var columnVisibility: NavigationSplitViewVisibility
    let dismiss: DismissAction

    var body: some ToolbarContent {
        ToolbarItem(placement: .topBarLeading) {
            Button("Back", systemImage: "chevron.backward") {
                dismiss()
            }
        }
        ToolbarItem(placement: .topBarLeading) {
            Button("Toggle Sidebar", systemImage: "sidebar.leading") {
                withAnimation {
                    columnVisibility = columnVisibility == .detailOnly ? .all : .detailOnly
                }
            }
        }
    }
}

private struct OutlineList: View {
    let topic: Topic
    @Binding var selection: Item.ID?

    var body: some View {
        List(topic.items, children: \.children, selection: $selection) { item in
            Label(item.title, systemImage: item.symbol)
                .lineLimit(1)
        }
        .listStyle(.sidebar)
        .navigationTitle(topic.title)
        .navigationBarTitleDisplayMode(.inline)
    }
}

private struct SelectedItemView: View {
    let topic: Topic
    let itemID: Item.ID?

    var body: some View {
        if let itemID, let item = topic.items.item(withID: itemID) {
            ItemDetailView(item: item)
        } else {
            ContentUnavailableView("Select an Item", systemImage: topic.symbol)
        }
    }
}

#Preview {
    NavigationStack {
        OutlineScreen(route: OutlineRoute(topic: .engineering, itemID: "Architecture"), isRegular: true)
    }
}
