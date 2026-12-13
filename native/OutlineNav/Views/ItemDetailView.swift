import SwiftUI

struct ItemDetailView: View {
    let item: Item

    var body: some View {
        List {
            Section {
                Label(item.summary, systemImage: item.symbol)
            }
            Section("Facts") {
                ForEach(item.facts, id: \.key) { fact in
                    LabeledContent(fact.key, value: fact.value)
                }
            }
            if let children = item.children {
                Section("Contains") {
                    ForEach(children) { child in
                        Label(child.title, systemImage: child.symbol)
                    }
                }
            }
        }
        .listStyle(.insetGrouped)
        .navigationTitle(item.title)
        .navigationBarTitleDisplayMode(.large)
    }
}
