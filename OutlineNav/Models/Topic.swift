import Foundation

/// The four tabs. Each one is a Confluence space with its own page tree (see `MockData.swift`).
enum Topic: String, CaseIterable, Identifiable {
    case engineering, product, design, handbook

    var id: Self { self }

    var title: String {
        switch self {
        case .engineering: "Engineering"
        case .product: "Product"
        case .design: "Design"
        case .handbook: "Team Handbook"
        }
    }

    /// The short Confluence space key.
    var key: String {
        switch self {
        case .engineering: "ENG"
        case .product: "PROD"
        case .design: "DES"
        case .handbook: "TEAM"
        }
    }

    var symbol: String {
        switch self {
        case .engineering: "hammer"
        case .product: "shippingbox"
        case .design: "paintpalette"
        case .handbook: "book"
        }
    }

    var items: [Item] {
        switch self {
        case .engineering: MockData.engineering
        case .product: MockData.product
        case .design: MockData.design
        case .handbook: MockData.handbook
        }
    }
}
