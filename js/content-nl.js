export const CORE_NL = {
  ranks: [
    { stars: 0, name: "Reiziger" },
    { stars: 60, name: "Zoeker van de Ster" },
    { stars: 140, name: "Sterrendrager" },
    { stars: 240, name: "Licht van Bethlehem" },
    { stars: 340, name: "Bewaker van het Verhaal" }
  ],
  pieces: [
    { id: "star", name: "De Ster", emoji: "⭐" },
    { id: "angel", name: "De Engel", emoji: "😇" },
    { id: "shepherd", name: "Een Herder", emoji: "🧑‍🌾" },
    { id: "sheep", name: "Een Schaap", emoji: "🐑" },
    { id: "mary", name: "Maria", emoji: "👩" },
    { id: "joseph", name: "Jozef", emoji: "👨" },
    { id: "wiseman", name: "Een Wijze Man", emoji: "🤴" },
    { id: "child", name: "Kind uit Bethlehem", emoji: "🧒" },
    { id: "baby", name: "Baby Jezus", emoji: "👶" },
    { id: "manger", name: "De Kribbe", emoji: "🛏️" },
    { id: "stable", name: "De Stal", emoji: "🛖" },
    { id: "palm", name: "Palmboom", emoji: "🌴" }
  ],
  characters: [
    { id: "wiseman", name: "Melchior de Wijze Man", emoji: "🤴", blurb: "Volg een mysterieuze ster vanuit het oosten helemaal naar een kribbe.", quests: ["wm-star", "wm-desert", "wm-herod", "wm-scholars", "wm-stable", "wm-gifts"] },
    { id: "shepherd", name: "De Herder", emoji: "🧑‍🌾", blurb: "Houd schapen in de gaten op de heuvels bij Bethlehem op de heiligste nacht.", quests: ["sh-angel", "sh-lantern", "sh-flock", "sh-sky", "sh-joy"] },
    { id: "sheep", name: "Het Kleine Schaap", emoji: "🐑", blurb: "Een nieuwsgierig lammetje dat een beetje te ver van de kudde afdwaalt.", quests: ["lp-lost", "lp-gather", "lp-cozy", "lp-voice", "lp-star"] },
    { id: "mary", name: "Maria", emoji: "👩", blurb: "Reis naar Bethlehem en vind een warme plek voor de baby.", quests: ["my-road", "my-rest", "my-song", "my-angel", "my-dream"] },
    { id: "joseph", name: "Jozef", emoji: "👨", blurb: "Wandel naast Maria en houd de wacht bij de stal.", quests: ["jo-doors", "jo-manger", "jo-watch", "jo-dream", "jo-egypt"] },
    { id: "angel", name: "De Engel", emoji: "😇", blurb: "Breng het goede nieuws door de nachtelijke lucht naar de herders.", quests: ["an-sing", "an-find", "an-star", "an-glory", "an-news"] },
    { id: "child", name: "Een Kind uit Bethlehem", emoji: "🧒", blurb: "Verken het stadje en zie de ster waar iedereen over praat.", quests: ["kd-explore", "kd-help", "kd-follow", "kd-tell", "kd-worship"] }
  ]
};
