import Foundation

enum MockData {
    static let space = [
        Item(id: "sun", title: "Sun", symbol: "sun.max", summary: "The star at the center of the solar system. It holds more than 99% of the system's mass."),
        Item(id: "inner", title: "Inner Planets", symbol: "globe.americas", summary: "Four small, rocky planets that orbit closest to the Sun.", children: [
            Item(id: "mercury", title: "Mercury", symbol: "circle.fill", summary: "The smallest planet. One year lasts 88 Earth days."),
            Item(id: "venus", title: "Venus", symbol: "cloud.fill", summary: "The hottest planet, under a thick carbon dioxide atmosphere."),
            Item(id: "earth", title: "Earth", symbol: "globe.europe.africa", summary: "The only place known to support life.", children: [
                Item(id: "moon", title: "Moon", symbol: "moon", summary: "Earth's only natural satellite. The same side always faces us."),
            ]),
            Item(id: "mars", title: "Mars", symbol: "mountain.2", summary: "The red planet, home of the tallest volcano in the solar system.", children: [
                Item(id: "phobos", title: "Phobos", symbol: "moon", summary: "The larger moon of Mars. It orbits three times each Martian day."),
                Item(id: "deimos", title: "Deimos", symbol: "moon", summary: "The smaller, more distant moon of Mars."),
            ]),
        ]),
        Item(id: "outer", title: "Outer Planets", symbol: "circle.hexagongrid", summary: "Four giant planets beyond the asteroid belt.", children: [
            Item(id: "jupiter", title: "Jupiter", symbol: "hurricane", summary: "The largest planet. Its Great Red Spot is a storm wider than Earth.", children: [
                Item(id: "europa", title: "Europa", symbol: "snowflake", summary: "An icy moon that probably hides a salt-water ocean."),
                Item(id: "ganymede", title: "Ganymede", symbol: "moon", summary: "The largest moon in the solar system."),
            ]),
            Item(id: "saturn", title: "Saturn", symbol: "circle.dashed", summary: "Known for bright rings made mostly of water ice."),
            Item(id: "uranus", title: "Uranus", symbol: "wind", summary: "An ice giant that rotates on its side."),
            Item(id: "neptune", title: "Neptune", symbol: "drop", summary: "The most distant planet, with the fastest winds."),
        ]),
        Item(id: "comets", title: "Comets", symbol: "sparkles", summary: "Icy bodies that grow a glowing tail when they come near the Sun."),
    ]

    static let recipes = [
        Item(id: "breakfast", title: "Breakfast", symbol: "sunrise", summary: "Quick dishes to start the day.", children: [
            Item(id: "pancakes", title: "Pancakes", symbol: "square.stack", summary: "Flour, milk, eggs, and a hot pan. Ready in 20 minutes."),
            Item(id: "omelette", title: "Omelette", symbol: "frying.pan", summary: "Three eggs, butter, and any filling you like."),
        ]),
        Item(id: "mains", title: "Main Courses", symbol: "fork.knife.circle", summary: "Larger dishes for lunch or dinner.", children: [
            Item(id: "pasta", title: "Pasta", symbol: "fork.knife", summary: "A base for many fast dinners.", children: [
                Item(id: "carbonara", title: "Carbonara", symbol: "flame", summary: "Eggs, pecorino, guanciale, and black pepper. No cream."),
                Item(id: "pesto", title: "Pesto", symbol: "leaf", summary: "Basil, pine nuts, garlic, parmesan, and olive oil."),
            ]),
            Item(id: "curry", title: "Chickpea Curry", symbol: "flame", summary: "Chickpeas simmered with tomato, ginger, and garam masala."),
        ]),
        Item(id: "dessert", title: "Desserts", symbol: "birthday.cake", summary: "Something sweet to finish.", children: [
            Item(id: "brownies", title: "Brownies", symbol: "square.grid.2x2", summary: "Dense chocolate squares. Take them out while the center is soft."),
            Item(id: "sorbet", title: "Lemon Sorbet", symbol: "snowflake", summary: "Lemon juice, sugar, and water, churned until smooth."),
        ]),
        Item(id: "bread", title: "Country Bread", symbol: "oven", summary: "A slow loaf with a crisp crust. Start the dough the night before."),
    ]

    static let travel = [
        Item(id: "japan", title: "Japan", symbol: "tram", summary: "Two weeks by train, from Tokyo to Kyoto.", children: [
            Item(id: "tokyo", title: "Tokyo", symbol: "building.2", summary: "Five days of food, museums, and neighborhood walks.", children: [
                Item(id: "shibuya", title: "Shibuya", symbol: "figure.walk", summary: "The famous crossing, best seen in the evening."),
                Item(id: "asakusa", title: "Asakusa", symbol: "building.columns", summary: "Old streets around the Senso-ji temple."),
            ]),
            Item(id: "kyoto", title: "Kyoto", symbol: "leaf", summary: "Temples, gardens, and the Arashiyama bamboo grove."),
        ]),
        Item(id: "italy", title: "Italy", symbol: "building.columns", summary: "A slow trip through three cities.", children: [
            Item(id: "rome", title: "Rome", symbol: "building.columns", summary: "The Forum, the Pantheon, and late dinners in Trastevere."),
            Item(id: "florence", title: "Florence", symbol: "paintpalette", summary: "Renaissance art within a short walk."),
            Item(id: "venice", title: "Venice", symbol: "ferry", summary: "Canals and quiet back streets early in the morning."),
        ]),
        Item(id: "iceland", title: "Iceland", symbol: "mountain.2", summary: "Drive the ring road past waterfalls, glaciers, and black beaches."),
        Item(id: "packing", title: "Packing List", symbol: "suitcase", summary: "What to bring on every trip.", children: [
            Item(id: "documents", title: "Documents", symbol: "doc.text", summary: "Passport, insurance, and printed reservations."),
            Item(id: "electronics", title: "Electronics", symbol: "cable.connector", summary: "Charger, plug adapter, and headphones."),
        ]),
    ]

    static let music = [
        Item(id: "strings", title: "Strings", symbol: "guitars", summary: "Instruments that make sound with vibrating strings.", children: [
            Item(id: "bowed", title: "Bowed", symbol: "line.diagonal", summary: "Played mainly with a bow.", children: [
                Item(id: "violin", title: "Violin", symbol: "music.note", summary: "The smallest and highest member of its family."),
                Item(id: "cello", title: "Cello", symbol: "music.note", summary: "Played seated, with a range close to the human voice."),
            ]),
            Item(id: "guitar", title: "Guitar", symbol: "guitars", summary: "Six strings, plucked or strummed."),
        ]),
        Item(id: "wind", title: "Wind", symbol: "wind", summary: "Instruments that make sound with moving air.", children: [
            Item(id: "flute", title: "Flute", symbol: "music.note", summary: "A woodwind without a reed."),
            Item(id: "trumpet", title: "Trumpet", symbol: "horn", summary: "A bright brass instrument with three valves."),
        ]),
        Item(id: "piano", title: "Piano", symbol: "pianokeys", summary: "88 keys that move felt hammers to strike the strings."),
        Item(id: "percussion", title: "Percussion", symbol: "metronome", summary: "Instruments you strike, shake, or scrape.", children: [
            Item(id: "timpani", title: "Timpani", symbol: "circle.circle", summary: "Large tuned drums with a pedal that changes the pitch."),
            Item(id: "marimba", title: "Marimba", symbol: "pianokeys.inverse", summary: "Wooden bars over resonator tubes, played with soft mallets."),
        ]),
    ]
}
