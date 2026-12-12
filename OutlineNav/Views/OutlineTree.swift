import SwiftUI

/// The wide layout's outline. It is custom because the stock `List` cannot
/// scroll sideways, which deep levels need to show their full titles.
struct OutlineTree: View {
    let items: [Item]
    @Binding var selection: Item.ID?
    @State private var expanded: Set<Item.ID>
    @State private var width: CGFloat = 0

    init(items: [Item], selection: Binding<Item.ID?>) {
        self.items = items
        _selection = selection
        let ancestors = selection.wrappedValue.flatMap(items.ancestorIDs(ofID:)) ?? []
        _expanded = State(initialValue: Set(ancestors))
    }

    var body: some View {
        ScrollView([.horizontal, .vertical]) {
            // Not lazy: a lazy stack doesn't measure its widest row, so the rows
            // would be too narrow for the deepest titles.
            VStack(alignment: .leading, spacing: 0) {
                ForEach(items) { item in
                    OutlineBranch(
                        item: item,
                        depth: 0,
                        minWidth: max(0, width - 2 * OutlineMetrics.margin),
                        selection: $selection,
                        expanded: $expanded
                    )
                }
            }
            // Gives every row the width of the widest one.
            .fixedSize(horizontal: true, vertical: false)
        }
        .contentMargins(.horizontal, OutlineMetrics.margin, for: .scrollContent)
        .defaultScrollAnchor(.topLeading)
        .scrollBounceBehavior(.basedOnSize, axes: .horizontal)
        .onGeometryChange(for: CGFloat.self, of: \.size.width) { width = $0 }
    }
}

/// Sizes that match the stock sidebar list.
private enum OutlineMetrics {
    static let margin: CGFloat = 16
    static let rowHeight: CGFloat = 52
    static let indentation: CGFloat = 20
    static let chevronWidth: CGFloat = 32
    static let iconWidth: CGFloat = 24
}

/// An item's row, followed by its children's rows while it is expanded.
private struct OutlineBranch: View {
    let item: Item
    let depth: Int
    let minWidth: CGFloat
    @Binding var selection: Item.ID?
    @Binding var expanded: Set<Item.ID>

    private var isExpanded: Binding<Bool> {
        Binding {
            expanded.contains(item.id)
        } set: { isExpanded in
            if isExpanded { expanded.insert(item.id) } else { expanded.remove(item.id) }
        }
    }

    var body: some View {
        OutlineRow(
            item: item,
            depth: depth,
            minWidth: minWidth,
            isSelected: selection == item.id,
            isExpanded: isExpanded
        ) {
            selection = item.id
        }
        if let children = item.children, isExpanded.wrappedValue {
            ForEach(children) { child in
                OutlineBranch(
                    item: child,
                    depth: depth + 1,
                    minWidth: minWidth,
                    selection: $selection,
                    expanded: $expanded
                )
            }
        }
    }
}

private struct OutlineRow: View {
    let item: Item
    let depth: Int
    let minWidth: CGFloat
    let isSelected: Bool
    @Binding var isExpanded: Bool
    let select: () -> Void

    private var indentation: CGFloat { CGFloat(depth) * OutlineMetrics.indentation }

    var body: some View {
        Button(action: select) {
            Label {
                Text(item.title)
            } icon: {
                Image(systemName: item.symbol)
                    .imageScale(.large)
                    .foregroundStyle(isSelected ? AnyShapeStyle(.white) : AnyShapeStyle(.tint))
            }
            .labelReservedIconWidth(OutlineMetrics.iconWidth)
            .lineLimit(1)
            .fixedSize()
            .foregroundStyle(isSelected ? AnyShapeStyle(.white) : AnyShapeStyle(.primary))
            .padding(.leading, OutlineMetrics.chevronWidth + indentation)
            .padding(.trailing, OutlineMetrics.margin)
            .frame(minWidth: minWidth, maxWidth: .infinity, minHeight: OutlineMetrics.rowHeight, alignment: .leading)
            .background(isSelected ? AnyShapeStyle(.tint) : AnyShapeStyle(.clear), in: .capsule)
            .contentShape(.capsule)
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
        .accessibilityActions {
            if item.children != nil {
                Button(isExpanded ? "Collapse" : "Expand", action: toggle)
            }
        }
        .overlay(alignment: .leading) {
            if item.children != nil {
                Button(action: toggle) {
                    Image(systemName: "chevron.forward")
                        .font(.footnote.bold())
                        .foregroundStyle(isSelected ? AnyShapeStyle(.white) : AnyShapeStyle(.primary))
                        .rotationEffect(.degrees(isExpanded ? 90 : 0))
                        .frame(width: OutlineMetrics.chevronWidth, height: OutlineMetrics.rowHeight)
                        .contentShape(.rect)
                }
                .buttonStyle(.plain)
                .padding(.leading, indentation)
                // VoiceOver uses the row's Expand and Collapse actions.
                .accessibilityHidden(true)
            }
        }
    }

    private func toggle() {
        withAnimation { isExpanded.toggle() }
    }
}

#Preview {
    @Previewable @State var selection: Item.ID? = "Shared access groups"
    OutlineTree(items: Topic.engineering.items, selection: $selection)
        .frame(width: 320)
}
