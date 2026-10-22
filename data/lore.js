
const loreDatabase = {

    "heart-kingdom": {
    name: "Heart Kingdom",
    category: "lands",
    subtitle: "The Kingdom of Natural Mana",
    description: "The Heart Kingdom is a land abundant in natural mana, governed by a royal lineage whose queens have maintained a close relationship with the Water Spirit, Undine.",
    connections: [
        "spade-kingdom"
    ]
},

    "spade-kingdom": {
    name: "Spade Kingdom",
    category: "lands",
    subtitle: "The Northern Kingdom",
    description: "The Spade Kingdom is one of the four major kingdoms of the continent. Its history is shaped by royal succession, political upheaval, and the emergence of the Dark Triad.",
    connections: [
        "dante-zogratis",
        "vanica-zogratis",
        "zenon-zogratis"
    ]
},
    "dante-zogratis": {
        name: "Dante Zogratis",
        category: "devil-hosts",
        image: "images/Dante Zogratis ChPro.png",
        subtitle: "The Dark Triad | Lucifero's Host",
        magic: "Body Magic",
        affiliation: "Spade Kingdom",
        description:
            "Dante Zogratis is a member of the Dark Triad and a host of the Supreme Devil Lucifero. His history is intertwined with the Zogratis bloodline and the forgotten legacy of Tzaphon.",
        connections: [
            "lucifero",
            "zogratis-family",
            "tzaphon"
        ]
    },

    "lucifero": {
        name: "Lucifero",
        category: "devils",
        subtitle: "Supreme Devil",
        magic: "Gravity Magic",
        description:
            "One of the most powerful Supreme Devils, whose influence extends through the underworld and its hosts.",
        connections: [
            "dante-zogratis",
            "tzaphon"
        ]
    },

    "tzaphon": {
        name: "Tzaphon",
        category: "lands",
        subtitle: "The Forgotten Northern Civilization",
        description:
            "The ancient northern homeland whose conflicts between the Thirdborn and Stonebearers shaped the origins of devils and their hosts.",
        connections: [
            "zogratis-family",
            "lucifero",
            "dante-zogratis"
        ]
    },

    "zogratis-family": {
        name: "Zogratis Family",
        category: "characters",
        subtitle: "An Ancient Bloodline",
        description:
            "A family whose origins and history are connected to the fall of Tzaphon and the eventual emergence of devil hosts.",
        connections: [
            "dante-zogratis",
            "tzaphon"
        ]
    },

    "vanica-zogratis": {
        name: "Vanica Zogratis",
        category: "devil-hosts",
        image: "images/Vanica Zogratis ChPro.jpg",
        subtitle: "The Dark Triad | Megicula's Host",
        magic: "Blood Magic",
        description:
            "A member of the Dark Triad and host of Megicula.",
        connections: ["zogratis-family"]
    },

    "zenon-zogratis": {
        name: "Zenon Zogratis",
        category: "devil-hosts",
        image: "images/Zenon Zogratis Character Profile.png",
        subtitle: "The Dark Triad | Beelzebub's Host",
        magic: "Bone Magic",
        description:
            "A member of the Dark Triad who entered into a contract with Beelzebub.",
        connections: ["zogratis-family"]
    },

    "lucius-zogratis": {
        name: "Lucius Zogratis",
        category: "devil-hosts",
        subtitle: "The Eldest Zogratis Sibling",
        magic: "Soul Magic",
        description:
            "The eldest Zogratis sibling, whose plans reshaped the destiny of the Clover Kingdom.",
        connections: ["zogratis-family"]
    },

    "nacht-faust": {
        name: "Nacht Faust",
        category: "devil-hosts",
        subtitle: "Vice-Captain of the Black Bulls",
        magic: "Shadow Magic",
        description:
            "A devil host whose contracts and family history are tied to the Faust lineage.",
        connections: []
    }
};
