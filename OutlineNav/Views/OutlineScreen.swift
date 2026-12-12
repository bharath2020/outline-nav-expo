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

/// How the wide layout's outline makes room for deep titles.
private enum OutlineStyle: String, CaseIterable, Identifiable {
    /// The outline scrolls sideways.
    case scrolling
    /// The outline's column can be dragged wider than half the window.
    case resizable

    var id: Self { self }

    var title: LocalizedStringKey {
        switch self {
        case .scrolling: "Scrolling"
        case .resizable: "Resizable"
        }
    }

    /// 400 points is also the system's default limit.
    var maxColumnWidth: CGFloat {
        switch self {
        case .scrolling: 400
        case .resizable: 900
        }
    }
}

/// How the outline's column shares the window with the detail.
private enum SidebarLayout: String, CaseIterable, Identifiable {
    case automatic
    /// The detail shrinks to make room for the outline.
    case sideBySide
    /// The outline covers part of a full-width detail.
    case overDetail

    var id: Self { self }

    var title: LocalizedStringKey {
        switch self {
        case .automatic: "Automatic"
        case .sideBySide: "Side by Side"
        case .overDetail: "Over Detail"
        }
    }
}

private extension View {
    /// Each style is a different type, so a change rebuilds the split view.
    @ViewBuilder
    func sidebarLayout(_ layout: SidebarLayout) -> some View {
        switch layout {
        case .automatic: navigationSplitViewStyle(.automatic)
        case .sideBySide: navigationSplitViewStyle(.balanced)
        case .overDetail: navigationSplitViewStyle(.prominentDetail)
        }
    }
}

private struct OutlineSplitView: View {
    let topic: Topic
    @Binding var selection: Item.ID?
    @AppStorage("outlineStyle") private var style = OutlineStyle.scrolling
    @AppStorage("sidebarLayout") private var layout = SidebarLayout.automatic
    @State private var columnVisibility = NavigationSplitViewVisibility.all
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationSplitView(columnVisibility: $columnVisibility) {
            Group {
                switch style {
                case .scrolling: OutlineTree(items: topic.items, selection: $selection)
                case .resizable: OutlineList(topic: topic, selection: $selection)
                }
            }
            .navigationTitle(topic.title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar(removing: .sidebarToggle)
            .toolbar {
                ToolbarItem(placement: .topBarLeading) {
                    HomeButton(dismiss: dismiss)
                }
                ToolbarItem(placement: .topBarTrailing) {
                    OutlineMenu(style: $style, layout: $layout)
                }
                ToolbarItem(placement: .topBarTrailing) {
                    SidebarToggle(columnVisibility: $columnVisibility)
                }
            }
            // Must come last: the other modifiers hide it from the split view.
            .navigationSplitViewColumnWidth(min: 280, ideal: 320, max: style.maxColumnWidth)
        } detail: {
            SelectedItemView(topic: topic, itemID: selection)
                .toolbar {
                    // Takes over from the outline's toolbar while the outline is hidden.
                    if columnVisibility == .detailOnly {
                        ToolbarItem(placement: .topBarLeading) {
                            HomeButton(dismiss: dismiss)
                        }
                        ToolbarSpacer(.fixed, placement: .topBarLeading)
                        ToolbarItem(placement: .topBarLeading) {
                            SidebarToggle(columnVisibility: $columnVisibility)
                        }
                    }
                }
                // Without a small minimum, the outline can't pass half of a portrait window.
                .navigationSplitViewColumnWidth(min: 320, ideal: 600)
        }
        .sidebarLayout(layout)
        // The stack's own bar would add a second row above the column bars.
        .toolbarVisibility(.hidden, for: .navigationBar)
    }
}

/// Returns to the tabs.
private struct HomeButton: View {
    let dismiss: DismissAction

    var body: some View {
        Button("Home", systemImage: "house") {
            dismiss()
        }
    }
}

private struct OutlineMenu: View {
    @Binding var style: OutlineStyle
    @Binding var layout: SidebarLayout

    var body: some View {
        Menu("Outline Options", systemImage: "list.bullet.indent") {
            Picker("Outline", selection: $style) {
                ForEach(OutlineStyle.allCases) { style in
                    Text(style.title)
                }
            }
            .labelsVisibility(.visible)
            Picker("Sidebar", selection: $layout) {
                ForEach(SidebarLayout.allCases) { layout in
                    Text(layout.title)
                }
            }
            .labelsVisibility(.visible)
        }
        .pickerStyle(.inline)
    }
}

/// Replaces the system's toggle, which always comes first when the outline is hidden.
private struct SidebarToggle: View {
    @Binding var columnVisibility: NavigationSplitViewVisibility

    var body: some View {
        Button("Toggle Sidebar", systemImage: "sidebar.leading") {
            withAnimation {
                columnVisibility = columnVisibility == .detailOnly ? .all : .detailOnly
            }
        }
    }
}

/// The stock outline, for the narrow layout and the resizable style.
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
