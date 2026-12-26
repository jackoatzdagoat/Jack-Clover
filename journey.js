// Jack Clover fan continuity. These chapters are separate from manga canon.
// Assessment answers refer only to the published record on this site.
const journey = [
  {
    id: "abandonment", title: "The Land Heaven Forgot", subtitle: "Tzaphon before and after the Divine Abandonment",
    sections: [
      ["The northern homeland", "Tzaphon was once a land of abundance. Its inhabitants possessed powerful magic and vast reserves of mana. Yet some sought to become living gods, turning to forbidden magic and sacrifices connected to Moloch's realm."],
      ["The Divine Abandonment", "The gods and nature withdrew their protection. The land became hostile and produced negative mana. The innocent elves retained their immense innate mana but lost the ability to draw upon the land."],
      ["The Original Stone", "Older than Tzaphonite civilization, the mysterious Stone revealed itself only to the elves, who swore to protect it. It divided itself and chose worthy elven wielders. The Stones conduct mana rather than generate it; in corrupted Tzaphon, they conduct negative mana. Only their wielders can channel environmental mana. Elven innate mana offsets the drawbacks of channeling it."]
    ],
    questions: [
      ["Why did nature abandon Tzaphon?", ["The land ran out of magic", "Its inhabitants pursued godhood through forbidden practices", "The elves destroyed the Original Stone"], 1],
      ["Who chose the Stonebearers?", ["The Original Stone itself", "Moloch", "The Thirdborn council"], 0],
      ["What is the function of the Stones?", ["Generate unlimited mana", "Erase all negative mana", "Conduct mana from their surroundings"], 2]
    ],
    reward: "Keeper of the First Record"
  },
  {
    id: "thirdborn", title: "The Price of Survival", subtitle: "Thirdborn evolution and the emergence of devils",
    sections: [
      ["The Thirdborn", "After the Divine Abandonment, the Thirdborn could no longer regulate their magic. They redirected it inward, developing bodily attributes such as eye, nail, skin and body magic. Greater deformity indicated poorer control."],
      ["The ranks of devils", "Sacrificial victims were reborn in Moloch's realm as low-ranking devils. Thirdborn who consumed one another became mid-ranking devils. A mid-ranking devil that consumed a Tzaphonite elf became high-ranking. Repeated consumption could make the original attribute increasingly abstract. Zagred's mouth-related clan is an example in this fan continuity."],
      ["A separate path", "Thirdborn do not become Supreme Devils. Some regained human form, a stable attribute and the ability to regulate their mana; they became the Zogratis, with a high aptitude for hosting devils."]
    ],
    questions: [
      ["What produces a mid-ranking devil?", ["A Stonebearer's oath", "Thirdborn consuming one another", "A failed Faust binding"], 1],
      ["What distinguishes a high-ranking devil's origin?", ["A mid-ranking devil consumes a Tzaphonite elf", "A low-ranking devil drinks natural mana", "A Thirdborn acquires a Stone"], 0],
      ["Can the Thirdborn become Supreme Devils in Jack Clover?", ["Yes, by consuming enough Thirdborn", "Yes, by making a pact", "No"], 2]
    ],
    reward: "Witness of the Thirdborn"
  },
  {
    id: "stonebearers", title: "The Protectors' Ruin", subtitle: "From Stonebearer to Supreme Devil",
    sections: [
      ["The impossible enemy", "The Stonebearers' natural magic could destroy a high-ranking devil's body but not permanently kill it: its heart remained and the body regenerated. In desperation they consumed devil hearts."],
      ["Assimilation", "Unlike channeling mana through a Stone, consuming hearts integrates potent negative mana into the elf. Physical and magical power increase, but accumulated negative mana interferes with identity and threatens psychological stability. The elves' natural disposition toward peace makes this corruption especially profound."],
      ["Cosmic imbalance", "The evolved magic remains nature-oriented but reaches cosmic principles. Every use risks further instability. Succumbing to this power and losing the original identity culminates in Supreme Devilhood. These beings are lords of natural law in imbalance."]
    ],
    questions: [
      ["Why did the Stonebearers first consume devil hearts?", ["To prove they were chosen", "To defeat enemies they could not permanently kill with natural magic", "To become rulers of Tzaphon"], 1],
      ["Which process changes an elf's original magic attribute?", ["Channeling mana through a Stone", "Taking the oath", "Assimilating negative mana from devil hearts"], 2],
      ["What is the cost of cosmic magical authority?", ["Psychological instability and possible loss of identity", "Loss of all magic instantly", "Becoming an ordinary human"], 0]
    ],
    reward: "Witness of the Stonebearers"
  },
  {
    id: "fracture", title: "The Fractured Bloodlines", subtitle: "Ancient Demons, Dark Elves, Fausts and Nephilim",
    sections: [
      ["The ancient anomaly", "Rare elven hybrids existed before the Abandonment. Extreme emotion and overwhelming forbidden magic involving hybrid mana can produce Ancient Demons. The early demons were sealed long before the later war; responsibility for their containment passed down. Ordinary elves instead become Dark Elves, with more powerful, scorched forms of their original magic."],
      ["The forbidden medium", "Some Thirdborn became the Fausts, using relics to regulate power. A faction discovered that relics linked to sacrificed individuals could summon specific devils. A small number successfully bound devils to relics; most failed and fused with their devil, becoming Nephilim, entirely new beings."],
      ["The Nephilim", "Initially they wield both inherited attributes chaotically at great output. Over time they develop independent identities, reason and direct command of mana; their inherited attributes dissipate. They can wield the elements, and the strongest combine them. Runes direct their magic because their demonic physiology prevents them from acquiring grimoires."]
    ],
    questions: [
      ["What distinguishes Ancient Demon transformations?", ["They require hybrid mana in conjunction with extreme emotion and forbidden magic", "They arise from all Stonebearers", "They are a rank of Thirdborn devil"], 0],
      ["What happens to most of the early Fausts who fail to bind a devil?", ["They become Supreme Devils", "They fuse with the devil and become Nephilim", "They become Stonebearers"], 1],
      ["Why do the evolved Nephilim use runes?", ["They cannot use mana", "They have no access to elements", "Their physiology prevents grimoire acquisition"], 2]
    ],
    reward: "Reader of Forbidden Bloodlines"
  },
  {
    id: "fall", title: "The Fall of Tzaphon", subtitle: "The last act of the Stonebearers",
    sections: [
      ["The final defense", "Stonebearers had inherited access to Ancient Demons, containing them through spatial pockets, ice, crystal and other methods. They could release them against devil armies and reseal them. At Tzaphon's end the ancient prisoners were released as a final contingency, even if the homeland itself were destroyed."],
      ["The great sealing", "Before fully succumbing to their corruption, the Stonebearers sought to protect the world from themselves. Beelzebub sealed the others and the mid- and high-ranking devils into the realm connected to Moloch. This established the original undivided Underworld. The Dark Elves and Nephilim battled in Tzaphon."],
      ["The aftermath", "The Zogratis survivors were Dante, Vanica, Zenon and Lucius/Julius. Faust survivors dispersed to Clover, Heart and Diamond, not Spade. Over time the Nephilim regained nature's favor, restored Tzaphon and came to reject their ancestors and the civilizations influenced by them. The seven layers of the Underworld were created later, at the First Advent."]
    ],
    questions: [
      ["Why were the Ancient Demons released at Tzaphon's end?", ["To allow the devils to conquer other lands", "As a final contingency to contain the threat even if the land was destroyed", "To create the Original Stone"], 1],
      ["Who sealed the corrupted Stonebearers and mid/high-ranking devils?", ["Beelzebub", "Zagred", "Dante"], 0],
      ["Was the first Underworld already divided into seven layers?", ["Yes", "It had four layers", "No, it was undivided"], 2]
    ],
    reward: "Keeper of Tzaphon"
  }
];
