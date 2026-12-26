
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

// Additional kingdom records and clearly identified Jack Clover connections.
Object.assign(loreDatabase, {
  "clover-kingdom": {name:"Clover Kingdom",category:"lands",subtitle:"The Kingdom of the Magic Knights",description:"The homeland of Asta and Yuno, defended by the Magic Knights.",connections:["nacht-faust","spade-kingdom"]},
  "diamond-kingdom": {name:"Diamond Kingdom",category:"lands",subtitle:"The Eastern Kingdom",description:"A kingdom known for military expansion and magical experimentation.",connections:["tzaphon"]},
  "thirdborn": {name:"Thirdborn",category:"characters",subtitle:"The Lost Control of Mana",description:"A population of Tzaphon that developed bodily magic after losing its ability to regulate mana. Its branches and transformations lead to mid- and high-ranking devils, Zogratis and Fausts.",connections:["tzaphon","zogratis-family","faust-family"],chapter:"thirdborn",fan:true},
  "stonebearers": {name:"Stonebearers",category:"characters",subtitle:"The Chosen Keepers",description:"Elves chosen by fragments of the Original Stone. Their consumption of high-ranking devil hearts eventually led to the evolution of Supreme Devils.",connections:["tzaphon","lucifero"],chapter:"stonebearers",fan:true},
  "faust-family": {name:"Faust Family",category:"characters",subtitle:"The Relic Binders",description:"A Thirdborn branch that developed devil-binding through linked relics.",connections:["nacht-faust","nephilim"],chapter:"fracture",fan:true},
  "nephilim": {name:"Nephilim",category:"characters",subtitle:"The Children of Fusion",description:"A new race born from failed devil-binding, later attaining direct command of mana and regaining nature's favor.",connections:["faust-family","tzaphon"],chapter:"fracture",fan:true},
  "ancient-demons": {name:"Ancient Demons",category:"characters",subtitle:"The Ancient Hybrid Anomaly",description:"Rare ancient transformations involving hybrid elven mana, extreme emotion and forbidden magic. The two later Spade demons arose from elven-Zogratis and elven-Grinberryall hybrids who opposed one another.",connections:["tzaphon","spade-kingdom"],chapter:"fracture",fan:true},
  "divine-abandonment": {name:"The Divine Abandonment",category:"events",subtitle:"The Loss of Nature's Favor",description:"Tzaphon lost divine protection after its inhabitants pursued godhood through forbidden practices.",connections:["tzaphon","thirdborn","stonebearers"],chapter:"abandonment",fan:true},
  "fall-of-tzaphon": {name:"The Fall of Tzaphon",category:"events",subtitle:"The Great Sealing",description:"The last defense and exile of the corrupted Stonebearers and devils into the original Underworld.",connections:["tzaphon","stonebearers","nephilim"],chapter:"fall",fan:true}
});
Object.assign(loreDatabase.tzaphon,{fan:true,chapter:"abandonment",connections:["divine-abandonment","thirdborn","stonebearers","fall-of-tzaphon","zogratis-family","lucifero"]});
Object.assign(loreDatabase["zogratis-family"],{fan:true,chapter:"thirdborn",connections:["thirdborn","dante-zogratis","tzaphon"]});
loreDatabase["nacht-faust"].connections=["faust-family"];
