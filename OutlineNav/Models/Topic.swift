import Foundation

/// The four tabs. Each one owns a separate set of items (see `MockData.swift`).
enum Topic: String, CaseIterable, Identifiable {
    case space, recipes, travel, music

    var id: Self { self }

    var title: String {
        switch self {
        case .space: "Space"
        case .recipes: "Recipes"
        case .travel: "Travel"
        case .music: "Music"
        }
    }

    var symbol: String {
        switch self {
        case .space: "moon.stars"
        case .recipes: "fork.knife"
        case .travel: "airplane"
        case .music: "music.note"
        }
    }

    var items: [Item] {
        switch self {
        case .space: MockData.space
        case .recipes: MockData.recipes
        case .travel: MockData.travel
        case .music: MockData.music
        }
    }
}
