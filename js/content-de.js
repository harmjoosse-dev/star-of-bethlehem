export const CORE_DE = {
  ranks: [
    { stars: 0, name: "Reisender" },
    { stars: 60, name: "Sternensucher" },
    { stars: 140, name: "Sternenträger" },
    { stars: 240, name: "Licht von Bethlehem" },
    { stars: 340, name: "Hüter des Verheißens" }
  ],
  pieces: [
    { id: "star", name: "Der Stern", emoji: "⭐" },
    { id: "angel", name: "Der Engel", emoji: "😇" },
    { id: "shepherd", name: "Ein Hirte", emoji: "🧑‍🌾" },
    { id: "sheep", name: "Ein Schaf", emoji: "🐑" },
    { id: "mary", name: "Maria", emoji: "👩" },
    { id: "joseph", name: "Josef", emoji: "👨" },
    { id: "wiseman", name: "Ein Weiser Mann", emoji: "🧙" },
    { id: "child", name: "Kind aus Bethlehem", emoji: "🧒" },
    { id: "baby", name: "Baby Jesus", emoji: "👶" },
    { id: "manger", name: "Die Krippe", emoji: "🌾" },
    { id: "stable", name: "Der Stall", emoji: "🏠" },
    { id: "palm", name: "Palmbaum", emoji: "🌴" }
  ],
  characters: [
    { id: "wiseman", name: "Melchior der Weise Mann", emoji: "🧙", blurb: "Reise einen mysteriösen Stern vom Osten ganz nach Bethlehem.", quests: ["wm-star", "wm-desert", "wm-herod", "wm-scholars", "wm-stable", "wm-gifts"] },
    { id: "shepherd", name: "Der Hirte", emoji: "🧑‍🌾", blurb: "Hüte Schafe auf den Hügeln bei Bethlehem in der heiligen Nacht.", quests: ["sh-angel", "sh-lantern", "sh-flock", "sh-sky", "sh-joy"] },
    { id: "sheep", name: "Das kleine Schaf", emoji: "🐑", blurb: "Ein neugieriges Lamm, das zu weit von der Herde weggewandert ist.", quests: ["lp-lost", "lp-gather", "lp-cozy", "lp-voice", "lp-star"] },
    { id: "mary", name: "Maria", emoji: "👩", blurb: "Reise nach Bethlehem und finde einen warmen Platz für das Baby.", quests: ["my-road", "my-rest", "my-song", "my-angel", "my-dream"] },
    { id: "joseph", name: "Josef", emoji: "👨", blurb: "Pass neben Maria auf und halte Wache bei dem Stall.", quests: ["jo-doors", "jo-manger", "jo-watch", "jo-dream", "jo-egypt"] },
    { id: "angel", name: "Der Engel", emoji: "😇", blurb: "Bring die gute Nachricht durch die Nacht zu den Hirten.", quests: ["an-sing", "an-find", "an-star", "an-glory", "an-news"] },
    { id: "child", name: "Ein Kind aus Bethlehem", emoji: "🧒", blurb: "Erkunde die kleine Stadt und sieh den Stern, über den alle reden.", quests: ["kd-explore", "kd-help", "kd-follow", "kd-tell", "kd-worship"] }
  ]
};
