import Foundation

/// A node in a topic's outline. Leaf items have `nil` children, so the outline
/// shows a disclosure arrow only where there is something to expand.
struct Item: Identifiable {
    let id: String
    let title: String
    let symbol: String
    let summary: String
    let facts: KeyValuePairs<String, String>
    var children: [Item]?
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
}
