export const QUESTS_EN_A = {
  "wm-star": {
    id: "wm-star", title: "A New Star", icon: "🌟", stars: 10, piece: "star",
    intro: "Matthew 2:1-2 — Magi from the East came to Jerusalem, saying: 'Where is the one who has been born king of the Jews? We saw his star...'",
    steps: [
      { t: "d", who: "Melchior", text: "Far in the East, I study the sky every night. Tonight... a new star! I have never seen anything like it — it glows and pulses!" },
      { t: "game", game: "stars", scene: "desert", cfg: { rounds: 6, time: 25 }, text: "Find the new star — it glows and pulses! 6 rounds, one timer!" },
      { t: "d", who: "Melchior", text: "The old writings say that when this star appears, a great king is born in the land of Judah. I must go and see!" }
    ]
  },
  "wm-desert": {
    id: "wm-desert", title: "Across the Desert", icon: "🐫", stars: 10,
    intro: "The road from the East crosses deserts and mountains — travelers follow the stars at night and rest by day.",
    steps: [
      { t: "d", who: "Melchior", text: "Our camels carry water skins and supplies. By day we follow the shade; by night we follow the stars. The desert is beautiful but tricky." },
      { t: "game", game: "path", scene: "desert", cfg: { tiles: 6, time: 30 }, text: "Tap the glowing stones in order to find the desert trail!" },
      { t: "d", who: "Melchior", text: "Look — a town ahead! Jerusalem, the city of King Herod. Let's ask where the newborn king is." }
    ]
  },
  "wm-herod": {
    id: "wm-herod", title: "King Herod", icon: "🤴", stars: 12,
    intro: "Matthew 2:3-8 — when King Herod heard about the new king, he was troubled and asked the chief priests where the Christ was to be born.",
    steps: [
      { t: "d", who: "Melchior", text: "King Herod receives us in his palace. He is friendly — but his eyes are worried. He wants to know where the new king is." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Why was King Herod troubled when the wise men arrived?", options: ["He feared a new king", "He lost his crown", "His camel ran away"], answer: 0, note: "Matthew 2:3 — 'When King Herod heard this he was disturbed.'", ref: "Matthew 2:3", verse: "\"When King Herod heard this he was disturbed, and all Jerusalem with him.\" — Matthew 2:3" },
        { q: "Who did Herod ask where the Christ was to be born?", options: ["The chief priests and teachers of the law", "His cooks", "The town crier"], answer: 0, note: "Matthew 2:4 — he called the chief priests and teachers and asked where the Messiah was to be born.", ref: "Matthew 2:4", verse: "\"...he called all the people's chief priests and teachers of the law together and asked them where the Messiah was to be born.\" — Matthew 2:4" },
        { q: "What did Herod tell the wise men to do?", options: ["Report back to him so he could worship too", "Go home immediately", "Stay for dinner"], answer: 0, note: "Matthew 2:8 — secretly he wanted to find the child himself.", ref: "Matthew 2:8", verse: "\"...he sent them to Bethlehem and said, 'Go and search carefully for the child... let me know, so that I too may go and worship him.'\" — Matthew 2:8" }
      ] }, text: "Answer the questions about King Herod!" },
      { t: "d", who: "Melchior", text: "We thank the king politely. But we will worship the child where the Scriptures say — in Bethlehem." }
    ]
  },
  "wm-scholars": {
    id: "wm-scholars", title: "The Scholars", icon: "📜", stars: 12,
    intro: "Matthew 2:5-6 — the scholars answered: 'In Bethlehem in Judea, for this is what the prophet wrote...'",
    steps: [
      { t: "d", who: "Melchior", text: "The teachers of the law unroll the scrolls. They read the prophet Micah aloud, word by word." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Which prophet foretold that a ruler would come from Bethlehem?", options: ["Isaiah", "Micah", "Jonah"], answer: 1, note: "Micah 5:2 — 'out of you will come for me one who will be ruler over Israel.'", ref: "Micah 5:2", verse: "\"But you, Bethlehem Ephrathah... out of you will come for me one who will be ruler over Israel.\" — Micah 5:2" },
        { q: "What did the scholars say about Bethlehem?", options: ["It is small but chosen", "It is the biggest city", "It is on the moon"], answer: 0, note: "Micah 5:2 — Bethlehem was 'small among the clans of Judah', yet chosen.", ref: "Micah 5:2", verse: "\"...though you are small among the clans of Judah, out of you will come for me one who will be ruler over Israel.\" — Micah 5:2" },
        { q: "Where did the scholars say the child would be found?", options: ["In Bethlehem of Judea", "In a palace in Rome", "In a temple in Egypt"], answer: 0, note: "Matthew 2:5-6 — 'In Bethlehem in Judea, for this is what the prophet wrote.'", ref: "Matthew 2:5-6", verse: "\"'In Bethlehem in Judea,' they replied, 'for this is what the prophet has written...'\" — Matthew 2:5-6" }
      ] }, text: "Answer the scholars' questions!" },
      { t: "d", who: "Melchior", text: "Bethlehem! Our star has been waiting for us. Onward — with haste!" }
    ]
  },
  "wm-stable": {
    id: "wm-stable", title: "The Stable", icon: "⭐", stars: 12, piece: "stable",
    intro: "Matthew 2:9-10 — the star went on ahead of them until it stopped over the place where the child was, and they were overjoyed.",
    steps: [
      { t: "d", who: "Melchior", text: "We leave Jerusalem and watch the sky. The star moves ahead of us... and then it STOPS, right over a little stable!" },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 6, time: 30 }, text: "Find the star that stops above the stable — it glows and pulses!" },
      { t: "d", who: "Melchior", text: "There — the star hangs above the stable door. This is the place the prophets spoke of!" }
    ]
  },
  "wm-gifts": {
    id: "wm-gifts", title: "The Gifts", icon: "🎁", stars: 15, piece: "wiseman",
    intro: "Matthew 2:11 — when they had entered the house, they saw the child with Mary his mother, and they fell down and worshiped him.",
    steps: [
      { t: "d", who: "Melchior", text: "Inside the stable we find Mary, Joseph, and a baby lying in a manger. We kneel and open our treasures." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "What three gifts did the wise men bring?", options: ["Gold, frankincense and myrrh", "Bread, cheese and wine", "Toys and games"], answer: 0, note: "Matthew 2:11 — gold for a king, frankincense for worship, myrrh used in royal burials.", ref: "Matthew 2:11", verse: "\"They opened their treasures and presented him with gifts of gold, frankincense and myrrh.\" — Matthew 2:11" },
        { q: "Why was gold a fitting gift?", options: ["It is a gift for a king", "It is tasty", "It glows in the dark"], answer: 0, note: "Gold was given to kings — the child is the King of Kings.", ref: "Matthew 2:11", verse: "\"They opened their treasures and presented him with gifts of gold, frankincense and myrrh.\" — Matthew 2:11" },
        { q: "What did the wise men do when they saw the child?", options: ["They knelt and worshiped", "They went shopping", "They took a nap"], answer: 0, note: "Matthew 2:11 — 'they fell down and worshiped him.'", ref: "Matthew 2:11", verse: "\"On coming to the house, they saw the child with his mother Mary, and they bowed down and worshiped him.\" — Matthew 2:11" }
      ] }, text: "Answer the questions about the gifts!" },
      { t: "d", who: "Melchior", text: "We leave our gifts and go home another way, as we were warned in a dream. What a night!" }
    ]
  },

  "sh-angel": {
    id: "sh-angel", title: "The Angel's Message", icon: "😇", stars: 10, piece: "shepherd",
    intro: "Luke 2:8-14 — shepherds were living out in the fields, keeping watch over their flocks at night.",
    steps: [
      { t: "d", who: "Shepherd", text: "We were watching our flocks by night on these hills when suddenly the sky filled with light and an angel stood before us!" },
      { t: "d", who: "Angel", text: "\"Do not be afraid! I bring you good news of great joy: today in the town of David a Savior is born — Christ the Lord!\"" },
      { t: "d", who: "Shepherd", text: "And the angel said: \"You will find a baby wrapped in cloths, lying in a manger.\" Then the whole sky sang with angels!" },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "The sky is full of stars — find the glowing, pulsing one in each round!" }
    ]
  },
  "sh-lantern": {
    id: "sh-lantern", title: "Light the Way", icon: "🏮", stars: 10,
    intro: "Luke 2:15 — when the angels left them, the shepherds said, 'Let's go to Bethlehem and see this thing that has happened.'",
    steps: [
      { t: "d", who: "Shepherd", text: "\"Let us go straight to Bethlehem,\" we said to one another. The night is dark, so we light our lanterns and follow the path." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Tap the lantern stones in order to light the path to Bethlehem!" },
      { t: "d", who: "Shepherd", text: "There it is — a little stable with a warm light inside. Let's hurry!" }
    ]
  },
  "sh-flock": {
    id: "sh-flock", title: "Gather the Flock", icon: "🐑", stars: 12,
    intro: "Luke 2:8, 17-20 — the shepherds hurried to find the baby and told everyone what had been told them about this child.",
    steps: [
      { t: "d", who: "Shepherd", text: "After the angels left, we made sure every sheep was safe before we went to bed. A shepherd never leaves even one behind." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "The sheep are wandering! Tap each one to gather the flock." },
      { t: "d", who: "Shepherd", text: "All accounted for. One, two, three... all safe. Now we can rest in peace." }
    ]
  },
  "sh-sky": {
    id: "sh-sky", title: "A Sky Full of Angels", icon: "🌌", stars: 12,
    intro: "Luke 2:13 — suddenly a great company of the heavenly host appeared with the angel, praising God.",
    steps: [
      { t: "d", who: "Shepherd", text: "One angel became many! The whole hillside glowed with heavenly light and song." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 6, time: 30 }, text: "Find the bright pulsing star in every round — join the heavenly song!" },
      { t: "d", who: "Shepherd", text: "\"Glory to God in the highest!\" We could not stop singing all the way to Bethlehem." }
    ]
  },
  "sh-joy": {
    id: "sh-joy", title: "Good News of Great Joy", icon: "🎉", stars: 12,
    intro: "Luke 2:10-12 — the angel said: 'Do not be afraid... I bring you good news of great joy... you will find a baby in a manger.'",
    steps: [
      { t: "d", who: "Shepherd", text: "That night we learned what 'good news of great joy' really means. Let's remember the details of the angel's message." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "What did the angel call the news he brought?", options: ["Good news of great joy", "A weather report", "A shopping list"], answer: 0, note: "Luke 2:10 — 'good news that will cause great joy for all the people.'", ref: "Luke 2:10", verse: "\"...I bring you good news that will cause great joy for all the people.\" — Luke 2:10" },
        { q: "What sign did the angel give the shepherds?", options: ["A baby wrapped in cloths, lying in a manger", "A golden crown", "A map to Rome"], answer: 0, note: "Luke 2:12 — the sign was humble: a baby in a manger.", ref: "Luke 2:12", verse: "\"This will be a sign to you: You will find a baby wrapped in cloths and lying in a manger.\" — Luke 2:12" },
        { q: "Where were the shepherds told the Savior was born?", options: ["In the town of David", "In Rome", "On a ship"], answer: 0, note: "Luke 2:11 — 'today in the town of David a Savior has been born to you.'", ref: "Luke 2:11", verse: "\"Today in the town of David a Savior has been born to you; he is the Messiah, the Lord.\" — Luke 2:11" }
      ] }, text: "Answer the questions about the angel's message!" },
      { t: "d", who: "Shepherd", text: "Great joy indeed. Come, let's go and see this thing the Lord has told us about!" }
    ]
  },

  "lp-lost": {
    id: "lp-lost", title: "The Lost Little Lamb", icon: "🌙", stars: 10,
    intro: "Luke 15:4 — the good shepherd leaves the ninety-nine sheep to search for the one that is lost.",
    steps: [
      { t: "d", who: "Little Sheep", text: "Baa! I wandered off to nibble some grass on the other side of the hill... and now I can't find my way back. It's so dark!" },
      { t: "d", who: "Shepherd", text: "Little one! There you are. Follow my lantern, step by step — don't rush." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Follow the glowing hoof-prints back to the flock!" },
      { t: "d", who: "Little Sheep", text: "Baa-baa! I'm home! I promise I'll stay close to the flock from now on." }
    ]
  },
  "lp-gather": {
    id: "lp-gather", title: "Gather the Flock", icon: "🐑", stars: 10, piece: "sheep",
    intro: "John 10:11-15 — the good shepherd lays down his life for the sheep and knows his sheep by name.",
    steps: [
      { t: "d", who: "Little Sheep", text: "Oh no — a noise in the bushes scattered everyone! The other sheep are bleating all over the hillside." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 7, time: 30 }, text: "Tap each sheep to bring the flock back together!" },
      { t: "d", who: "Little Sheep", text: "We're all together again. Best flock in all of Bethlehem! Baa!" }
    ]
  },
  "lp-cozy": {
    id: "lp-cozy", title: "A Cozy Spot", icon: "🧶", stars: 10,
    intro: "Luke 2:6-7 — when the time came, Mary gave birth to her firstborn son and laid him in a manger.",
    steps: [
      { t: "d", who: "Little Sheep", text: "Tonight is special. Even we sheep can tell something wonderful is happening in the town below." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "Where was Jesus born?", options: ["In a palace", "In a stable in Bethlehem", "In the Roman senate"], answer: 1, note: "Luke 2:7 says Jesus was born in Bethlehem and laid in a manger because there was no room at the inn.", ref: "Luke 2:6-7", verse: "\"...she gave birth to her firstborn, a son. She wrapped him in cloths and placed him in a manger, because there was no guest room for them.\" — Luke 2:7" },
        { q: "What was Jesus laid in after he was born?", options: ["A soft bed", "A manger", "A wheelbarrow"], answer: 1, note: "A manger is the feeding trough for animals — humble, but warm with straw.", ref: "Luke 2:7, 12", verse: "\"...you will find a baby wrapped in cloths and lying in a manger.\" — Luke 2:12" },
        { q: "Who visited Jesus in the stable that night?", options: ["Shepherds and wise men", "Roman soldiers", "Candy merchants"], answer: 0, note: "Luke 2:15-20 tells of the shepherds; Matthew 2:1-12 tells of the wise men from the East.", ref: "Luke 2:15 / Matthew 2:1", verse: "\"When the angels had left them... the shepherds said to one another, 'Let's go to Bethlehem...'\" — Luke 2:15" }
      ] }, text: "Answer these questions about the first Christmas night!" },
      { t: "d", who: "Little Sheep", text: "I'll dream of stars tonight. Goodnight, Bethlehem!" }
    ]
  },
  "lp-voice": {
    id: "lp-voice", title: "The Shepherd's Voice", icon: "🔊", stars: 12,
    intro: "John 10:3-5 — the sheep hear the shepherd's voice; he calls his own sheep by name and leads them out.",
    steps: [
      { t: "d", who: "Little Sheep", text: "Sometimes the flock gets nervous. But when our shepherd calls, we know his voice — and we follow, every one of us." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "Whose voice do the sheep follow?", options: ["Their shepherd's voice", "Any stranger", "A crow"], answer: 0, note: "John 10:5 — 'the sheep will never follow a stranger; they will run from him because they do not recognize his voice.'", ref: "John 10:5", verse: "\"...the sheep listen to his voice. He calls his own sheep by name and leads them out... the sheep follow him, because they know his voice.\" — John 10:4-5" },
        { q: "What does the shepherd do for his sheep?", options: ["He lays down his life for them", "He hides from them", "He sells them"], answer: 0, note: "John 10:11 — 'The good shepherd lays down his life for the sheep.'", ref: "John 10:11", verse: "\"The good shepherd lays down his life for the sheep.\" — John 10:11" },
        { q: "What did Jesus say about his sheep?", options: ["My sheep hear my voice and I know them", "Sheep are silly", "I forget their names"], answer: 0, note: "John 10:27 — 'My sheep listen to my voice; I know them, and they follow me.'", ref: "John 10:27", verse: "\"My sheep listen to my voice; I know them, and they follow me.\" — John 10:27" }
      ] }, text: "Answer the questions about the shepherd and his sheep!" },
      { t: "d", who: "Little Sheep", text: "Baa! There he calls — flock, let's go! I always know his voice." }
    ]
  },
  "lp-star": {
    id: "lp-star", title: "Dream of Stars", icon: "🌠", stars: 12,
    intro: "Luke 15:6 — the shepherd rejoices when the lost sheep is found: 'Rejoice with me; I have found my lost sheep.'",
    steps: [
      { t: "d", who: "Little Sheep", text: "Tonight the sky over the hills is full of stars. I'm going to make a wish on the brightest one." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "Find the glowing, pulsing star in each round before the timer ends!" },
      { t: "d", who: "Little Sheep", text: "Wish made! Baa... goodnight, starry Bethlehem." }
    ]
  }
};
