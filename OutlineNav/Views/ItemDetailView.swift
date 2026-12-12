import SwiftUI

struct ItemDetailView: View {
    let item: Item

    var body: some View {
        Form {
            Section {
                VStack(spacing: 12) {
                    Image(systemName: item.symbol)
                        .font(.system(size: 64))
                        .foregroundStyle(.tint)
                        .accessibilityHidden(true)
                    Text(item.title)
                        .font(.largeTitle.bold())
                    Text(item.summary)
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.center)
                }
                .frame(maxWidth: .infinity)
                .padding()
            }
            if let children = item.children {
                Section("Contains") {
                    ForEach(children) { child in
                        Label(child.title, systemImage: child.symbol)
                    }
                }
            }
        }
        .navigationTitle(item.title)
        .navigationBarTitleDisplayMode(.inline)
    }
}
