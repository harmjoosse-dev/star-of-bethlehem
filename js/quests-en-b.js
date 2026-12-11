export const QUESTS_EN_B = {
  "my-road": {
    id: "my-road", title: "The Long Road", icon: "🫏", stars: 10,
    intro: "Luke 2:1-5 — in those days Caesar Augustus issued a decree that a census should be taken, and everyone went to their own town to register.",
    steps: [
      { t: "d", who: "Mary", text: "Joseph and I traveled from Nazareth to Bethlehem, the city of David, because the emperor ordered everyone to register in their hometown." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Why did Mary and Joseph go to Bethlehem?", options: ["For a holiday", "To register for the census", "To visit a funfair"], answer: 1, note: "Luke 2:4-5 — Joseph went to Bethlehem, the town of David, because he belonged to the house of David.", ref: "Luke 2:4-5", verse: "\"So Joseph also went up from the town of Nazareth in Galilee to Judea, to Bethlehem... He went there to register with Mary.\" — Luke 2:4-5" },
        { q: "Who was Mary's husband?", options: ["Joseph", "Peter", "Julius Caesar"], answer: 0, note: "Mary was pledged to be married to Joseph, a descendant of David (Luke 1:27).", ref: "Luke 1:27", verse: "\"...the virgin's name was Mary. She was pledged to be married to Joseph, a descendant of David.\" — Luke 1:27" },
        { q: "About how far is Nazareth from Bethlehem?", options: ["About 90 miles on foot", "5 minutes by car", "Across the ocean"], answer: 0, note: "The road from Nazareth to Bethlehem is roughly 140 km — about a week's walk with a donkey!", ref: "Luke 2:4", verse: "\"So Joseph also went up from the town of Nazareth in Galilee to Judea, to Bethlehem...\" — Luke 2:4" }
      ] }, text: "Remember the journey — answer these questions!" },
      { t: "d", who: "Mary", text: "The road was long and dusty, but every step brought us closer to the promise God had made." }
    ]
  },
  "my-rest": {
    id: "my-rest", title: "A Place to Rest", icon: "🚪", stars: 12, piece: "mary",
    intro: "Luke 2:7 — 'because there was no guest room for them' they stayed in a stable.",
    steps: [
      { t: "d", who: "Mary", text: "We arrived in Bethlehem in the evening, but the inn was full — every door was closed to us. Where could we go?" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tap the open doors in order to find a place to rest!" },
      { t: "d", who: "Mary", text: "At last, a kind man let us use his stable. It was humble, but it was warm, and there was straw for a bed. Thank you, God." }
    ]
  },
  "my-song": {
    id: "my-song", title: "A Mother's Lullaby", icon: "🎶", stars: 12,
    intro: "Luke 2:7, 13-14 — and suddenly there was with the angel a multitude of the heavenly host praising God.",
    steps: [
      { t: "d", who: "Mary", text: "That night, my baby boy was born. I wrapped him in cloths and laid him in the manger, and I sang him the softest lullaby." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Tap the glowing, pulsing star in each round to make a lullaby!" },
      { t: "d", who: "Mary", text: "Hush now, little one. Sleep, my love. The whole sky is watching over you." }
    ]
  },
  "my-angel": {
    id: "my-angel", title: "The Angel Gabriel", icon: "😇", stars: 12,
    intro: "Luke 1:26-38 — God sent the angel Gabriel to Nazareth to a virgin pledged to be married to Joseph.",
    steps: [
      { t: "d", who: "Mary", text: "Long before the journey, an angel visited me in Nazareth and told me I would have a son. I said yes to God's plan." },
      { t: "game", game: "quiz", scene: "day", cfg: { questions: [
        { q: "Which angel visited Mary in Nazareth?", options: ["Gabriel", "Michael", "A postman"], answer: 0, note: "Luke 1:26 — 'God sent the angel Gabriel to Nazareth.'", ref: "Luke 1:26", verse: "\"In the sixth month of Elizabeth's pregnancy, God sent the angel Gabriel to Nazareth...\" — Luke 1:26" },
        { q: "What name was Mary told to give her son?", options: ["Jesus", "Moses", "Zebra"], answer: 0, note: "Luke 1:31 — 'You will conceive and give birth to a son, and you are to call him Jesus.'", ref: "Luke 1:31", verse: "\"You will conceive and give birth to a son, and you are to call him Jesus.\" — Luke 1:31" },
        { q: "How would Mary's son be conceived?", options: ["By the Holy Spirit", "By magic", "By a shooting star"], answer: 0, note: "Luke 1:35 — 'The Holy Spirit will come on you, and the power of the Most High will overshadow you.'", ref: "Luke 1:35", verse: "\"The Holy Spirit will come on you, and the power of the Most High will overshadow you...\" — Luke 1:35" }
      ] }, text: "Answer the questions about the angel Gabriel!" },
      { t: "d", who: "Mary", text: "\"I am the Lord's servant,\" I answered. And everything happened just as the angel said." }
    ]
  },
  "my-dream": {
    id: "my-dream", title: "A Dream of Wonder", icon: "💤", stars: 12,
    intro: "Isaiah 7:14 — 'The virgin will conceive and give birth to a son, and will call him Immanuel' (God with us).",
    steps: [
      { t: "d", who: "Mary", text: "On this holy night I dream of stars, of angels, of a manger. Everything feels like a dream — a beautiful, holy dream." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "What Old Testament name means 'God with us'?", options: ["Immanuel", "Ezekiel", "Barnabas"], answer: 0, note: "Isaiah 7:14 and Matthew 1:23 — the virgin's son would be called Immanuel.", ref: "Isaiah 7:14", verse: "\"Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel.\" — Isaiah 7:14" },
        { q: "Who told Joseph to name the baby Jesus?", options: ["An angel in a dream", "A neighbor", "A fortune teller"], answer: 0, note: "Matthew 1:20-21 — an angel of the Lord appeared to Joseph in a dream.", ref: "Matthew 1:20-21", verse: "\"...an angel of the Lord appeared to him in a dream... 'you are to give him the name Jesus, because he will save his people from their sins.'\" — Matthew 1:20-21" },
        { q: "What does 'Jesus' mean?", options: ["The Lord saves", "Lucky star", "Little sheep"], answer: 0, note: "Matthew 1:21 — 'he will save his people from their sins' — Jesus means 'the Lord saves'.", ref: "Matthew 1:21", verse: "\"She will give birth to a son, and you are to give him the name Jesus, because he will save his people from their sins.\" — Matthew 1:21" }
      ] }, text: "Answer the questions about the dream!" },
      { t: "d", who: "Mary", text: "A dream come true. God is with us — Emmanuel!" }
    ]
  },

  "jo-doors": {
    id: "jo-doors", title: "Knocking on Doors", icon: "🚪", stars: 10,
    intro: "Matthew 1:18-25 and Luke 2:4-7 — Joseph was a righteous man who took Mary as his wife and cared for her.",
    steps: [
      { t: "d", who: "Joseph", text: "I knocked on door after door in Bethlehem, asking if there was any room for Mary. Everyone was full for the census. I had to keep my faith." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "What was Joseph's job?", options: ["A fisherman", "A carpenter", "A lion tamer"], answer: 1, note: "Jesus was known as 'the carpenter's son' (Mark 6:3) — Joseph taught him the trade.", ref: "Mark 6:3", verse: "\"Isn't this the carpenter? Isn't this Mary's son...?\" — Mark 6:3" },
        { q: "Why couldn't the innkeeper give them a room?", options: ["The inn was full", "He was closed for renovations", "He was on a ski trip"], answer: 0, note: "Luke 2:7 — 'there was no guest room for them', because Bethlehem was crowded with travelers for the census.", ref: "Luke 2:7", verse: "\"...because there was no guest room for them.\" — Luke 2:7" },
        { q: "Where did Mary and Joseph finally stay?", options: ["In a stable", "Under a bridge", "In a treehouse"], answer: 0, note: "Animals were kept in the stable on the ground floor of many homes — warm and sheltered.", ref: "Luke 2:7", verse: "\"She wrapped him in cloths and placed him in a manger, because there was no guest room for them.\" — Luke 2:7" }
      ] }, text: "Answer the questions about Joseph's search!" },
      { t: "d", who: "Joseph", text: "At last someone pointed to a stable. Not a palace — but a warm, safe place. God provides in humble ways." }
    ]
  },
  "jo-manger": {
    id: "jo-manger", title: "Building the Manger", icon: "🪵", stars: 12,
    intro: "Luke 2:7, 16 — the manger was ready, and Mary laid her son there; the shepherds found exactly that.",
    steps: [
      { t: "d", who: "Joseph", text: "I gathered wood and straw and prepared the manger — the feeding trough for animals — to make a soft bed for the baby." },
      { t: "game", game: "path", scene: "stable", cfg: { tiles: 5, time: 25 }, text: "Place the straw and wood in order to build the manger!" },
      { t: "d", who: "Joseph", text: "It's ready. A simple bed, made with love. Our little king deserves the best we can give — and this is it." }
    ]
  },
  "jo-watch": {
    id: "jo-watch", title: "Keeping Watch", icon: "🌙", stars: 12, piece: "joseph",
    intro: "Matthew 2:13-15 — Joseph was warned in a dream to flee to Egypt to protect the child from Herod.",
    steps: [
      { t: "d", who: "Joseph", text: "That night I kept watch outside the stable. The stars seemed brighter than ever, and I knew something holy was happening." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Find the glowing, pulsing star guarding the stable in each round!" },
      { t: "d", who: "Joseph", text: "I'll protect my family with my life. Sleep well, Mary. Sleep well, little one." }
    ]
  },
  "jo-dream": {
    id: "jo-dream", title: "A Dream and a Promise", icon: "💤", stars: 12,
    intro: "Matthew 1:18-24 — this is how the birth of Jesus came about: his mother Mary was pledged to Joseph, and an angel spoke to him in a dream.",
    steps: [
      { t: "d", who: "Joseph", text: "Before the baby came, I had a dream. An angel told me not to be afraid to take Mary as my wife, and to name the baby Jesus." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Why did the angel tell Joseph not to divorce Mary?", options: ["Because her child was from the Holy Spirit", "Because she was rich", "Because it was Tuesday"], answer: 0, note: "Matthew 1:20 — 'Joseph son of David, do not be afraid to take Mary home as your wife, because what is conceived in her is from the Holy Spirit.'", ref: "Matthew 1:20", verse: "\"But as he was considering this, an angel of the Lord appeared to him in a dream... 'do not be afraid to take Mary home as your wife, because what is conceived in her is from the Holy Spirit.'\" — Matthew 1:20" },
        { q: "What did the angel say the baby would do?", options: ["Save his people from their sins", "Build a big house", "Win a race"], answer: 0, note: "Matthew 1:21 — 'he will save his people from their sins.'", ref: "Matthew 1:21", verse: "\"...you are to give him the name Jesus, because he will save his people from their sins.\" — Matthew 1:21" },
        { q: "What did Joseph do after the dream?", options: ["He woke up and did as the angel said", "He went back to sleep", "He told the neighbors first"], answer: 0, note: "Matthew 1:24 — 'When Joseph woke up, he did what the angel of the Lord had commanded him.'", ref: "Matthew 1:24", verse: "\"When Joseph woke up, he did what the angel of the Lord had commanded him and took Mary home as his wife.\" — Matthew 1:24" }
      ] }, text: "Answer the questions about Joseph's dream!" },
      { t: "d", who: "Joseph", text: "Dreams can be God's way of speaking to us. I listened — and everything came true." }
    ]
  },
  "jo-egypt": {
    id: "jo-egypt", title: "Flight to Egypt", icon: "🌅", stars: 12,
    intro: "Matthew 2:13-15, 19-23 — an angel warned Joseph in a dream to flee to Egypt; later they returned to Nazareth.",
    steps: [
      { t: "d", who: "Joseph", text: "After the wise men left, I had another dream: 'Get up, take the child and his mother and escape to Egypt.' Herod wanted to kill the child! We left at once, in the night." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Where did the angel tell Joseph to flee?", options: ["To Egypt", "To Rome", "To a beach resort"], answer: 0, note: "Matthew 2:13 — 'take the child and his mother and escape to Egypt.'", ref: "Matthew 2:13", verse: "\"...an angel of the Lord appeared to Joseph in a dream. 'Get up,' he said, 'take the child and his mother and escape to Egypt.'\" — Matthew 2:13" },
        { q: "What Old Testament words did this fulfill?", options: ["Out of Egypt I called my son", "Egypt is far away", "Egypt has pyramids"], answer: 0, note: "Matthew 2:15 quotes Hosea 11:1 — 'Out of Egypt I called my son.'", ref: "Hosea 11:1", verse: "\"...Out of Egypt I called my son.\" — Hosea 11:1 (quoted in Matthew 2:15)" },
        { q: "Where did the family live after Egypt?", options: ["Nazareth in Galilee", "Bethlehem again", "Jerusalem"], answer: 0, note: "Matthew 2:22-23 — they settled in Nazareth, so Jesus would be called a Nazarene.", ref: "Matthew 2:23", verse: "\"...he went and lived in a town called Nazareth. So was fulfilled what was said through the prophets, that he would be called a Nazarene.\" — Matthew 2:23" }
      ] }, text: "Answer the questions about the flight to Egypt!" },
      { t: "d", who: "Joseph", text: "God protected us through it all. Egypt was safe — and one day we came home to Nazareth." }
    ]
  },

  "an-sing": {
    id: "an-sing", title: "Sing the Good News", icon: "🎵", stars: 10, piece: "angel",
    intro: "Luke 2:13-14 — suddenly a great company of the heavenly host appeared, praising God and saying...",
    steps: [
      { t: "d", who: "Angel", text: "God gave me a wonderful message to deliver. My voice joined the whole heavenly host, singing: \"Glory to God in the highest, and on earth peace, goodwill toward men!\"" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 25 }, text: "Find the pulsing star in every round and raise the song of praise!" },
      { t: "d", who: "Angel", text: "What a night! The good news is out — a Savior is born!" }
    ]
  },
  "an-find": {
    id: "an-find", title: "Find the Shepherds", icon: "🐑", stars: 10,
    intro: "Luke 2:8, 10-12 — the angel said: 'Do not be afraid... today in the town of David a Savior is born.'",
    steps: [
      { t: "d", who: "Angel", text: "I must find the shepherds watching their flocks in the fields near Bethlehem. Down through the night air I go — can you help me spot them?" },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "Tap the sheep in the fields to find the shepherds watching over them!" },
      { t: "d", who: "Angel", text: "There they are, asleep under the stars. Wake up, shepherds — great news for you!" }
    ]
  },
  "an-star": {
    id: "an-star", title: "A Star is Born", icon: "⭐", stars: 12,
    intro: "Matthew 2:2, 9-10 — the star they had seen in the East went ahead of them until it stopped over the place where the child was.",
    steps: [
      { t: "d", who: "Angel", text: "And above it all, the star shines over the stable where the Christ child lies. My work is done — the star will guide the wise men from the East." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "What appeared in the sky to guide the wise men?", options: ["A comet", "A star", "A kite"], answer: 1, note: "Matthew 2:2 — 'we saw his star when we were in the East'.", ref: "Matthew 2:2", verse: "\"...We saw his star when we were in the East and have come to worship him.\" — Matthew 2:2" },
        { q: "What did the angels sing to the shepherds?", options: ["Glory to God in the highest", "Happy birthday to you", "The wheels on the bus"], answer: 0, note: "Luke 2:14 — 'Glory to God in the highest heaven, and on earth peace...'", ref: "Luke 2:14", verse: "\"Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.\" — Luke 2:14" },
        { q: "Who told the shepherds about Jesus?", options: ["An angel", "A talking camel", "A shopkeeper"], answer: 0, note: "Luke 2:10 — the angel said, 'Do not be afraid. I bring you good news...'", ref: "Luke 2:10", verse: "\"But the angel said to them, 'Do not be afraid. I bring you good news that will cause great joy for all the people.'\" — Luke 2:10" }
      ] }, text: "Answer the angel's questions about the first Christmas!" }
    ]
  },
  "an-glory": {
    id: "an-glory", title: "Glory in the Highest", icon: "🌟", stars: 12,
    intro: "Luke 2:13-14 — the heavenly host praised God: 'Glory to God in the highest heaven, and on earth peace.'",
    steps: [
      { t: "d", who: "Angel", text: "The more angels joined the song, the brighter the sky became. Even the stars seemed to sing along!" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 30 }, text: "Find the glowing, pulsing star in each round — the sky is singing!" },
      { t: "d", who: "Angel", text: "Glory to God! And peace on earth. That is the song of Christmas." }
    ]
  },
  "an-news": {
    id: "an-news", title: "Spread the News", icon: "📣", stars: 12,
    intro: "Luke 2:17-20 — the shepherds spread the word about what had been told them, and everyone who heard it wondered at it.",
    steps: [
      { t: "d", who: "Angel", text: "My last task of the night: make sure the news travels. The shepherds will tell everyone in Bethlehem — and beyond!" },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "What did the shepherds do after seeing the baby?", options: ["They spread the word about what they had been told", "They kept it secret", "They sold tickets"], answer: 0, note: "Luke 2:17 — 'the shepherds returned, glorifying and praising God... and spread the word.'", ref: "Luke 2:17", verse: "\"...the shepherds... spread the word concerning what had been told them about this child.\" — Luke 2:17-18" },
        { q: "How did people react to the shepherds' story?", options: ["They wondered at what was said", "They laughed it off", "They fell asleep"], answer: 0, note: "Luke 2:18 — 'everyone who heard it wondered at what the shepherds said to them.'", ref: "Luke 2:18", verse: "\"But everyone who heard it wondered at what the shepherds said to them.\" — Luke 2:18" },
        { q: "What did Mary do with all these things?", options: ["She treasured them in her heart and pondered them", "She wrote a blog", "She forgot them"], answer: 0, note: "Luke 2:19 — 'Mary treasured up all these things and pondered them in her heart.'", ref: "Luke 2:19", verse: "\"But Mary treasured up all these things and pondered them in her heart.\" — Luke 2:19" }
      ] }, text: "Answer the questions about spreading the news!" },
      { t: "d", who: "Angel", text: "The news is on its way. My night's work is done — hallelujah!" }
    ]
  },

  "kd-explore": {
    id: "kd-explore", title: "Explore Bethlehem", icon: "🏘️", stars: 10,
    intro: "Luke 2:15-20 — the shepherds found Mary and Joseph and the baby lying in the manger, and spread the word.",
    steps: [
      { t: "d", who: "You", text: "I'm a kid in Bethlehem, and tonight everyone is talking about something amazing. Let's explore the little streets and see what's happening!" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 5, time: 25 }, text: "Tap the glowing street stones to explore the town!" },
      { t: "d", who: "You", text: "Past the market, past the well... everyone is whispering about a light in the hills and a song in the sky!" }
    ]
  },
  "kd-help": {
    id: "kd-help", title: "Help a Neighbor", icon: "🤝", stars: 10, piece: "child",
    intro: "Luke 10:25-37 — Jesus taught the parable of the Good Samaritan: love your neighbor as yourself.",
    steps: [
      { t: "d", who: "You", text: "Old widow Hannah is carrying a heavy water jug. In our town, we help each other. Let me see what I can do." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "What is the kindest thing to do for a neighbor who needs help?", options: ["Laugh at them", "Help carry their load", "Hide their jug"], answer: 1, note: "Luke 10:27 — 'Love your neighbor as yourself.'", ref: "Luke 10:27", verse: "\"'Love the Lord your God with all your heart... and love your neighbor as yourself.'\" — Luke 10:27" },
        { q: "Jesus taught us to love our neighbor as whom?", options: ["As ourselves", "As a stranger", "As a grumpy goat"], answer: 0, note: "The second greatest commandment is to love your neighbor as yourself (Matthew 22:39).", ref: "Matthew 22:39", verse: "\"...Love your neighbor as yourself.\" — Matthew 22:39" },
        { q: "How did the townspeople treat Mary and Joseph at the inn?", options: ["They all gave them rooms", "There was no room for them", "They threw a party"], answer: 1, note: "Luke 2:7 — the inn was full, so they stayed in the stable.", ref: "Luke 2:7", verse: "\"...because there was no guest room for them.\" — Luke 2:7" }
      ] }, text: "Answer the questions about kindness!" },
      { t: "d", who: "You", text: "\"Thank you, child!\" she said. Kindness makes Bethlehem a better place — especially on a night like this." }
    ]
  },
  "kd-follow": {
    id: "kd-follow", title: "Follow the Star", icon: "🌟", stars: 12,
    intro: "Matthew 2:9-10 — the star went on ahead of the wise men, and they were overjoyed when it stopped over the child.",
    steps: [
      { t: "d", who: "You", text: "Look up! The whole sky is lit with a great star, and a bright song is floating down from the hills. Everyone is following it!" },
      { t: "game", game: "stars", scene: "town", cfg: { rounds: 6, time: 30 }, text: "Find the glowing, pulsing star in each round before the song fades!" },
      { t: "d", who: "You", text: "At the stable we found a baby in a manger, and angels singing overhead. Best Christmas ever!" }
    ]
  },
  "kd-tell": {
    id: "kd-tell", title: "Tell Everyone!", icon: "📣", stars: 12,
    intro: "Matthew 28:19-20 — Jesus said: 'Go and make disciples of all nations... I am with you always.'",
    steps: [
      { t: "d", who: "You", text: "I ran home and told my whole family about the baby in the stable! Now everyone in Bethlehem knows. Telling the good news is important." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "What did Jesus tell his followers to do?", options: ["Go and make disciples of all nations", "Keep it a secret", "Only tell kings"], answer: 0, note: "Matthew 28:19 — 'Go and make disciples of all nations, baptizing them...'", ref: "Matthew 28:19", verse: "\"Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.\" — Matthew 28:19" },
        { q: "What promise did Jesus give them?", options: ["I am with you always", "I will call you later", "Bring me snacks"], answer: 0, note: "Matthew 28:20 — 'I am with you always, to the very end of the age.'", ref: "Matthew 28:20", verse: "\"...I am with you always, to the very end of the age.\" — Matthew 28:20" },
        { q: "Who spread the news in Bethlehem that night?", options: ["The shepherds", "Nobody", "Only the king"], answer: 0, note: "Luke 2:17-18 — the shepherds spread the word, and everyone wondered.", ref: "Luke 2:17-18", verse: "\"...the shepherds... spread the word concerning what had been told them about this child.\" — Luke 2:17" }
      ] }, text: "Answer the questions about telling the good news!" },
      { t: "d", who: "You", text: "I'm telling everyone I meet. This news is too good to keep to myself!" }
    ]
  },
  "kd-worship": {
    id: "kd-worship", title: "Come and See", icon: "🏃", stars: 12,
    intro: "Luke 2:15-16 — the shepherds went with haste and found Mary and Joseph, and the baby lying in the manger.",
    steps: [
      { t: "d", who: "You", text: "The shepherds ran through the streets saying 'Come and see!' I grabbed my coat and ran with them to the stable!" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tap the glowing stones in order to run to the stable with the shepherds!" },
      { t: "d", who: "You", text: "There was the baby, just as they said! I knelt down too. Come and see — the Savior is born!" }
    ]
  }
};
