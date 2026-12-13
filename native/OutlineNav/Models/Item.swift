import Foundation

/// A node in a space's page tree: a page or a folder. Items without children
/// have `nil` children, so the outline shows a disclosure arrow only where
/// there is something to expand.
struct Item: Identifiable {
    /// Titles are unique within a space, as they are in Confluence.
    var id: String { title }
    let title: String
    let symbol: String
    /// Shown under the title in the tab's list.
    let subtitle: String
    /// Shown at the top of the detail.
    let summary: String
    let facts: KeyValuePairs<String, String>
    var children: [Item]?
}

extension Item {
    static func page(
        _ title: String,
        symbol: String = "doc.text",
        excerpt: String,
        author: String,
        updated: String,
        status: String = "Current",
        labels: String,
        children: [Item]? = nil
    ) -> Item {
        Item(
            title: title,
            symbol: symbol,
            subtitle: excerpt,
            summary: excerpt,
            facts: [
                "Type": "Page",
                "Author": author,
                "Last updated": updated,
                "Status": status,
                "Labels": labels,
            ],
            children: children
        )
    }

    static func folder(_ title: String, summary: String, updated: String, children: [Item]) -> Item {
        let count = children.count == 1 ? "1 item" : "\(children.count) items"
        return Item(
            title: title,
            symbol: "folder",
            subtitle: count,
            summary: summary,
            facts: ["Type": "Folder", "Contents": count, "Last updated": updated],
            children: children
        )
    }

    /// Builds a deep branch from a flat list: each page becomes the child of the one before it.
    static func nested(_ top: Item, _ rest: Item...) -> Item {
        ([top] + rest).reversed().reduce(nil as Item?) { child, page in
            var page = page
            if let child { page.children = [child] }
            return page
        } ?? top
    }
}

extension [Item] {
    /// Finds an item at any depth.
    func item(withID id: Item.ID) -> Item? {
        for item in self {
            if item.id == id { return item }
            if let match = item.children?.item(withID: id) { return match }
        }
        return nil
    }
    /// The IDs of the items above the given one, from the top down, or `nil` if it isn't here.
    func ancestorIDs(ofID id: Item.ID) -> [Item.ID]? {
        for item in self {
            if item.id == id { return [] }
            if let path = item.children?.ancestorIDs(ofID: id) { return [item.id] + path }
        }
        return nil
    }
}
