export const QUESTS_NL_B = {
  "my-road": {
    id: "my-road", title: "De Lange Weg", icon: "🫏", stars: 10,
    intro: "Lucas 2:1-5 — in die dagen ging er een gebod uit van keizer Augustus dat een telling moest plaatsvinden; iedereen ging naar zijn eigen stad.",
    steps: [
      { t: "d", who: "Maria", text: "Jozef en ik reisden van Nazareth naar Bethlehem, de stad van David, omdat de keizer beval dat iedereen zich in zijn eigen stad moest laten inschrijven." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Waarom gingen Maria en Jozef naar Bethlehem?", options: ["Voor vakantie", "Om zich te laten inschrijven voor de telling", "Naar een kermis"], answer: 1, note: "Lucas 2:4-5 — Jozef ging naar Bethlehem, de stad van David, omdat hij uit het huis van David kwam.", ref: "Lucas 2:4-5", verse: "\"Ook Jozef ging op van Nazareth in Galilea naar Judea, naar Bethlehem... Hij ging erheen om zich te laten inschrijven met Maria.\" — Lucas 2:4-5" },
        { q: "Wie was de man van Maria?", options: ["Jozef", "Petrus", "Julius Caesar"], answer: 0, note: "Maria was verloofd met Jozef, een nakomeling van David (Lucas 1:27).", ref: "Lucas 1:27", verse: "\"...de maagd heette Maria. Zij was verloofd met Jozef, een nakomeling van David.\" — Lucas 1:27" },
        { q: "Hoe ver is het ongeveer van Nazareth naar Bethlehem?", options: ["Ongeveer 140 km te voet", "5 minuten met de auto", "Over de oceaan"], answer: 0, note: "De weg van Nazareth naar Bethlehem is ongeveer 140 km — ruim een week lopen met een ezel!", ref: "Lucas 2:4", verse: "\"Ook Jozef ging op van Nazareth in Galilea naar Judea, naar Bethlehem...\" — Lucas 2:4" }
      ] }, text: "Denk aan de reis — beantwoord deze vragen!" },
      { t: "d", who: "Maria", text: "De weg was lang en stoffig, maar elke stap bracht ons dichter bij de belofte die God gedaan had." }
    ]
  },
  "my-rest": {
    id: "my-rest", title: "Een Plek om te Rusten", icon: "🚪", stars: 12, piece: "mary",
    intro: "Lucas 2:7 — 'omdat er geen plaats was in de herberg' verbleven ze in een stal.",
    steps: [
      { t: "d", who: "Maria", text: "We kwamen 's avonds in Bethlehem aan, maar de herberg was vol — elke deur was voor ons dicht. Waar konden we heen?" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tik de open deuren op volgorde om een plek te vinden om te rusten!" },
      { t: "d", who: "Maria", text: "Eindelijk liet een vriendelijke man ons zijn stal gebruiken. Bescheiden, maar warm, en er was stro voor een bed. Dank U, God." }
    ]
  },
  "my-song": {
    id: "my-song", title: "Een Wiegelied van een Moeder", icon: "🎶", stars: 12,
    intro: "Lucas 2:7, 13-14 — plotseling stond er bij de engel een menigte van het hemelse heir die God loofde.",
    steps: [
      { t: "d", who: "Maria", text: "Die nacht werd mijn babyzoon geboren. Ik wikkelde Hem in doeken, legde Hem in de kribbe en zong Hem het zachtste wiegelied." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Tik in elke ronde op de gloeiende pulserende ster om een wiegelied te maken!" },
      { t: "d", who: "Maria", text: "Sst, kleintje. Slaap, mijn schat. De hele hemel kijkt over je." }
    ]
  },
  "my-angel": {
    id: "my-angel", title: "De Engel Gabriël", icon: "😇", stars: 12,
    intro: "Lucas 1:26-38 — God stuurde de engel Gabriël naar Nazareth, naar een maagd die verloofd was met Jozef.",
    steps: [
      { t: "d", who: "Maria", text: "Lang voor de reis bezocht een engel mij in Nazareth en zei dat ik een zoon zou krijgen. Ik zei ja tegen Gods plan." },
      { t: "game", game: "quiz", scene: "day", cfg: { questions: [
        { q: "Welke engel bezocht Maria in Nazareth?", options: ["Gabriël", "Michaël", "Een postbode"], answer: 0, note: "Lucas 1:26 — 'God stuurde de engel Gabriël naar Nazareth.'", ref: "Lucas 1:26", verse: "\"In de zesde maand van de zwangerschap van Elisabet stuurde God de engel Gabriël naar Nazareth...\" — Lucas 1:26" },
        { q: "Welke naam moest Maria haar zoon geven?", options: ["Jezus", "Mozes", "Zebra"], answer: 0, note: "Lucas 1:31 — 'je zult zwanger worden en een zoon baren, en Hem de naam Jezus geven.'", ref: "Lucas 1:31", verse: "\"Je zult zwanger worden en een zoon baren, en Hem de naam Jezus geven.\" — Lucas 1:31" },
        { q: "Hoe zou Maria's zoon ontvangen worden?", options: ["Door de Heilige Geest", "Door toverkunst", "Door een vallende ster"], answer: 0, note: "Lucas 1:35 — 'De Heilige Geest zal over u komen en de kracht van de Allerhoogste zal u overschaduwen.'", ref: "Lucas 1:35", verse: "\"De Heilige Geest zal over u komen en de kracht van de Allerhoogste zal u overschaduwen...\" — Lucas 1:35" }
      ] }, text: "Beantwoord de vragen over de engel Gabriël!" },
      { t: "d", who: "Maria", text: "\"Ik ben de dienstmaagd van de Here,\" antwoordde ik. En alles gebeurde precies zoals de engel zei." }
    ]
  },
  "my-dream": {
    id: "my-dream", title: "Een Droom vol Verwondering", icon: "💤", stars: 12,
    intro: "Jesaja 7:14 — 'Zie, de maagd zal zwanger worden en een zoon baren, en hem Immanuël noemen' (God met ons).",
    steps: [
      { t: "d", who: "Maria", text: "Op deze heilige nacht droom ik van sterren, van engelen, van een kribbe. Alles voelt als een droom — een mooie, heilige droom." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Welke Oudtestamentische naam betekent 'God met ons'?", options: ["Immanuël", "Ezechiël", "Barnabas"], answer: 0, note: "Jesaja 7:14 en Matteüs 1:23 — de zoon van de maagd zou Immanuël genoemd worden.", ref: "Jesaja 7:14", verse: "\"Daarom zal de Here zelf u een teken geven: de maagd zal zwanger worden en een zoon baren, en hem Immanuël noemen.\" — Jesaja 7:14" },
        { q: "Wie zei tegen Jozef dat hij de baby Jezus moest noemen?", options: ["Een engel in een droom", "Een buurman", "Een waarzegger"], answer: 0, note: "Matteüs 1:20-21 — een engel van de Here verscheen aan Jozef in een droom.", ref: "Matteüs 1:20-21", verse: "\"...verscheen hem een engel van de Here in een droom... 'geef Hem de naam Jezus, want Hij zal zijn volk redden van hun zonden.'\" — Matteüs 1:20-21" },
        { q: "Wat betekent de naam 'Jezus'?", options: ["De Here redt", "Geluksster", "Klein schaap"], answer: 0, note: "Matteüs 1:21 — 'Hij zal zijn volk redden van hun zonden' — Jezus betekent 'de Here redt'.", ref: "Matteüs 1:21", verse: "\"Zij zal een zoon baren en gij zult Hem de naam Jezus geven, want Hij zal zijn volk redden van hun zonden.\" — Matteüs 1:21" }
      ] }, text: "Beantwoord de vragen over de droom!" },
      { t: "d", who: "Maria", text: "Een droom die werkelijkheid werd. God is met ons — Immanuël!" }
    ]
  },

  "jo-doors": {
    id: "jo-doors", title: "Op Deuren Kloppen", icon: "🚪", stars: 10,
    intro: "Matteüs 1:18-25 en Lucas 2:4-7 — Jozef was een rechtvaardig man die Maria tot vrouw nam en voor haar zorgde.",
    steps: [
      { t: "d", who: "Jozef", text: "Ik klopte op deur na deur in Bethlehem en vroeg of er voor Maria een kamer was. Iedereen was vol vanwege de telling. Ik moest in geloof volhouden." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Wat was het beroep van Jozef?", options: ["Visser", "Timmerman", "Leeuwentemmer"], answer: 1, note: "Jezus werd 'de zoon van de timmerman' genoemd (Marcus 6:3) — Jozef leerde Hem het vak.", ref: "Marcus 6:3", verse: "\"Is dit niet de timmerman, de zoon van Maria...?\" — Marcus 6:3" },
        { q: "Waarom kon de herbergier hun geen kamer geven?", options: ["De herberg was vol", "Hij was dicht voor renovatie", "Hij was op skivakantie"], answer: 0, note: "Lucas 2:7 — 'er was geen plaats in de herberg', omdat Bethlehem vol zat met reizigers voor de telling.", ref: "Lucas 2:7", verse: "\"...omdat er voor hen geen plaats was in het nachtverblijf.\" — Lucas 2:7" },
        { q: "Waar verbleven Maria en Jozef uiteindelijk?", options: ["In een stal", "Onder een brug", "In een boomhut"], answer: 0, note: "In veel huizen werden dieren beneden in de stal gehouden — warm en beschut.", ref: "Lucas 2:7", verse: "\"Zij wikkelde Hem in doeken en legde Hem in een kribbe, omdat er geen plaats was in het nachtverblijf.\" — Lucas 2:7" }
      ] }, text: "Beantwoord de vragen over Jozefs zoektocht!" },
      { t: "d", who: "Jozef", text: "Eindelijk wees iemand naar een stal. Geen paleis — maar een warme, veilige plek. God zorgt op bescheiden manier." }
    ]
  },
  "jo-manger": {
    id: "jo-manger", title: "De Kribbe Bouwen", icon: "🪵", stars: 12,
    intro: "Lucas 2:7, 16 — de kribbe was klaar en Maria legde haar zoon erin; de herders vonden precies dat.",
    steps: [
      { t: "d", who: "Jozef", text: "Ik verzamelde hout en stro en maakte van de kribbe — de voerbak voor dieren — een zacht bed voor de baby." },
      { t: "game", game: "path", scene: "stable", cfg: { tiles: 5, time: 25 }, text: "Plaats het stro en hout op volgorde om de kribbe te bouwen!" },
      { t: "d", who: "Jozef", text: "Klaar. Een eenvoudig bed, gemaakt met liefde. Onze kleine koning verdient het beste — en dit is het." }
    ]
  },
  "jo-watch": {
    id: "jo-watch", title: "De Wacht Houden", icon: "🌙", stars: 12, piece: "joseph",
    intro: "Matteüs 2:13-15 — Jozef werd in een droom gewaarschuwd om naar Egypte te vluchten om het kind te beschermen.",
    steps: [
      { t: "d", who: "Jozef", text: "Die nacht hield ik de wacht buiten de stal. De sterren leken feller dan ooit en ik wist dat er iets heiligs gebeurde." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Vind in elke ronde de gloeiende pulserende ster die de stal bewaakt!" },
      { t: "d", who: "Jozef", text: "Ik zal mijn gezin met mijn leven beschermen. Slaap lekker, Maria. Slaap lekker, kleintje." }
    ]
  },
  "jo-dream": {
    id: "jo-dream", title: "Een Droom en een Belofte", icon: "💤", stars: 12,
    intro: "Matteüs 1:18-24 — zo kwam de geboorte van Jezus tot stand: zijn moeder Maria was verloofd met Jozef, en een engel sprak tot hem in een droom.",
    steps: [
      { t: "d", who: "Jozef", text: "Voordat de baby kwam, had ik een droom. Een engel zei dat ik niet bang hoefde te zijn om Maria als vrouw te nemen, en dat ik de baby Jezus moest noemen." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Waarom zei de engel dat Jozef Maria niet moest wegsturen?", options: ["Omdat haar kind van de Heilige Geest was", "Omdat zij rijk was", "Omdat het dinsdag was"], answer: 0, note: "Matteüs 1:20 — 'Jozef, zoon van David, wees niet bang om Maria als vrouw te nemen, want wat in haar ontvangen is, is van de Heilige Geest.'", ref: "Matteüs 1:20", verse: "\"...verscheen hem een engel van de Here in een droom... 'wees niet bang om Maria als vrouw te nemen, want wat in haar ontvangen is, is van de Heilige Geest.'\" — Matteüs 1:20" },
        { q: "Wat zou de baby doen?", options: ["Zijn volk redden van hun zonden", "Een groot huis bouwen", "Een wedstrijd winnen"], answer: 0, note: "Matteüs 1:21 — 'Hij zal zijn volk redden van hun zonden.'", ref: "Matteüs 1:21", verse: "\"...geef Hem de naam Jezus, want Hij zal zijn volk redden van hun zonden.\" — Matteüs 1:21" },
        { q: "Wat deed Jozef na de droom?", options: ["Hij werd wakker en deed wat de engel zei", "Hij ging weer slapen", "Hij vertelde het eerst aan de buren"], answer: 0, note: "Matteüs 1:24 — 'Toen Jozef wakker werd, deed hij wat de engel van de Here hem bevolen had.'", ref: "Matteüs 1:24", verse: "\"Toen Jozef wakker werd, deed hij wat de engel van de Here hem bevolen had en nam Maria als zijn vrouw.\" — Matteüs 1:24" }
      ] }, text: "Beantwoord de vragen over Jozefs droom!" },
      { t: "d", who: "Jozef", text: "Dromen kunnen Gods manier zijn om tot ons te spreken. Ik luisterde — en alles kwam uit." }
    ]
  },
  "jo-egypt": {
    id: "jo-egypt", title: "De Vlucht naar Egypte", icon: "🌅", stars: 12,
    intro: "Matteüs 2:13-15, 19-23 — een engel waarschuwde Jozef in een droom om naar Egypte te vluchten; later keerden ze terug naar Nazareth.",
    steps: [
      { t: "d", who: "Jozef", text: "Nadat de wijzen waren vertrokken, had ik opnieuw een droom: 'Sta op, neem het kind en zijn moeder en vlucht naar Egypte.' Herodes wilde het kind doden! We gingen meteen, in de nacht." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Waarheen zei de engel dat Jozef moest vluchten?", options: ["Naar Egypte", "Naar Rome", "Naar een vakantiepark"], answer: 0, note: "Matteüs 2:13 — 'neem het kind en zijn moeder en vlucht naar Egypte.'", ref: "Matteüs 2:13", verse: "\"...verscheen hem een engel van de Here in een droom. 'Sta op,' zei hij, 'neem het kind en zijn moeder en vlucht naar Egypte.'\" — Matteüs 2:13" },
        { q: "Welke Oudtestamentische woorden werden zo vervuld?", options: ["Uit Egypte heb Ik mijn zoon geroepen", "Egypte is ver weg", "Egypte heeft piramides"], answer: 0, note: "Matteüs 2:15 citeert Hosea 11:1 — 'Uit Egypte heb Ik mijn zoon geroepen.'", ref: "Hosea 11:1", verse: "\"...Uit Egypte heb Ik mijn zoon geroepen.\" — Hosea 11:1 (geciteerd in Matteüs 2:15)" },
        { q: "Waar ging het gezin wonen na Egypte?", options: ["Nazareth in Galilea", "Opnieuw Bethlehem", "Jeruzalem"], answer: 0, note: "Matteüs 2:22-23 — ze gingen in Nazareth wonen, zodat Jezus een Nazarener genoemd zou worden.", ref: "Matteüs 2:23", verse: "\"...ging hij wonen in een stad die Nazareth heet. Zo werd vervuld wat door de profeten gezegd is, dat Hij Nazarener zou heten.\" — Matteüs 2:23" }
      ] }, text: "Beantwoord de vragen over de vlucht naar Egypte!" },
      { t: "d", who: "Jozef", text: "God beschermde ons door alles heen. Egypte was veilig — en op een dag keerden we naar huis, naar Nazareth." }
    ]
  },

  "an-sing": {
    id: "an-sing", title: "Zing het Goede Nieuws", icon: "🎵", stars: 10, piece: "angel",
    intro: "Lucas 2:13-14 — plotseling verscheen er een grote schare van het hemelse heir die God loofde en zei...",
    steps: [
      { t: "d", who: "Engel", text: "God gaf mij een prachtige boodschap. Mijn stem voegde zich bij het hele hemelse heir, zingend: \"Ere zij God in de hoogste hemelen, en vrede op aarde!\"" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 25 }, text: "Vind in elke ronde de pulserende ster en verhef het loflied!" },
      { t: "d", who: "Engel", text: "Wat een nacht! Het goede nieuws is uit — een Heiland is geboren!" }
    ]
  },
  "an-find": {
    id: "an-find", title: "Zoek de Herders", icon: "🐑", stars: 10,
    intro: "Lucas 2:8, 10-12 — de engel zei: 'Vreest niet... heden is u in de stad van David een Heiland geboren.'",
    steps: [
      { t: "d", who: "Engel", text: "Ik moet de herders vinden die in de velden bij Bethlehem hun kudde bewaken. Door de nachtelijke lucht daal ik af — kun jij ze helpen vinden?" },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "Tik op de schapen in de velden om de herders te vinden die erover waken!" },
      { t: "d", who: "Engel", text: "Daar zijn ze, in slaap onder de sterren. Word wakker, herders — groot nieuws voor jullie!" }
    ]
  },
  "an-star": {
    id: "an-star", title: "Er is een Ster Geboren", icon: "⭐", stars: 12,
    intro: "Matteüs 2:2, 9-10 — de ster ging voor hen uit, tot hij stilstond boven de plaats waar het kind was.",
    steps: [
      { t: "d", who: "Engel", text: "En boven alles schijnt de ster boven de stal waar het Christuskind ligt. Mijn werk is gedaan — de ster zal de wijzen uit het oosten leiden." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Wat verscheen er aan de hemel om de wijzen te leiden?", options: ["Een komeet", "Een ster", "Een vlieger"], answer: 1, note: "Matteüs 2:2 — 'wij hebben zijn ster in het oosten gezien'.", ref: "Matteüs 2:2", verse: "\"...wij hebben zijn ster in het oosten gezien en zijn gekomen om Hem te aanbidden.\" — Matteüs 2:2" },
        { q: "Wat zongen de engelen tot de herders?", options: ["Ere zij God in de hoogste hemelen", "Lang zal hij leven", "De wielen van de bus"], answer: 0, note: "Lucas 2:14 — 'Ere zij God in de hoogste hemel, en vrede op aarde.'", ref: "Lucas 2:14", verse: "\"Ere zij God in de hoogste hemel, en vrede op aarde, in de mensen aan wie Hij zijn gunst schenkt.\" — Lucas 2:14" },
        { q: "Wie vertelde de herders over Jezus?", options: ["Een engel", "Een pratende kameel", "Een winkelier"], answer: 0, note: "Lucas 2:10 — de engel zei: 'Vreest niet. Ik breng u een goede boodschap...'", ref: "Lucas 2:10", verse: "\"Maar de engel zei tot hen: 'Vreest niet, want zie, ik verkondig u grote blijdschap...'\" — Lucas 2:10" }
      ] }, text: "Beantwoord de vragen van de engel over de eerste kerst!" }
    ]
  },
  "an-glory": {
    id: "an-glory", title: "Ere zij God in de Hoogste", icon: "🌟", stars: 12,
    intro: "Lucas 2:13-14 — het hemelse heir loofde God: 'Ere zij God in de hoogste hemel, en vrede op aarde.'",
    steps: [
      { t: "d", who: "Engel", text: "Hoe meer engelen zich bij het lied voegden, hoe helderder de hemel werd. Zelfs de sterren leken mee te zingen!" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 30 }, text: "Vind in elke ronde de gloeiende pulserende ster — de hemel zingt!" },
      { t: "d", who: "Engel", text: "Ere zij God! En vrede op aarde. Dat is het lied van Kerst." }
    ]
  },
  "an-news": {
    id: "an-news", title: "Vertel het Voort", icon: "📣", stars: 12,
    intro: "Lucas 2:17-20 — de herders vertelden het woord voort, en ieder die het hoorde verwonderde zich erover.",
    steps: [
      { t: "d", who: "Engel", text: "Mijn laatste taak van de nacht: zorg dat het nieuws reist. De herders zullen het iedereen in Bethlehem vertellen — en daarbuiten!" },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Wat deden de herders nadat zij de baby hadden gezien?", options: ["Ze vertelden het woord voort", "Ze hielden het geheim", "Ze verkochten kaartjes"], answer: 0, note: "Lucas 2:17 — 'de herders... vertelden het woord voort over wat hun over dit kind gezegd was.'", ref: "Lucas 2:17", verse: "\"...de herders... vertelden het woord voort over wat hun over dit kind gezegd was.\" — Lucas 2:17-18" },
        { q: "Hoe reageerden de mensen op het verhaal van de herders?", options: ["Ze verwonderden zich ervoor", "Ze lachten het weg", "Ze vielen in slaap"], answer: 0, note: "Lucas 2:18 — 'ieder die het hoorde, verwonderde zich over wat de herders hun zeiden.'", ref: "Lucas 2:18", verse: "\"Maar ieder die het hoorde, verwonderde zich over wat de herders hun zeiden.\" — Lucas 2:18" },
        { q: "Wat deed Maria met al die dingen?", options: ["Ze bewaarde ze in haar hart en overwoog ze", "Ze schreef een blog", "Ze vergat ze"], answer: 0, note: "Lucas 2:19 — 'Maria bewaarde al deze woorden en overwoog ze in haar hart.'", ref: "Lucas 2:19", verse: "\"Maar Maria bewaarde al deze woorden en overwoog ze in haar hart.\" — Lucas 2:19" }
      ] }, text: "Beantwoord de vragen over het doorvertellen!" },
      { t: "d", who: "Engel", text: "Het nieuws is onderweg. Mijn nachtwerk is gedaan — halleluja!" }
    ]
  },

  "kd-explore": {
    id: "kd-explore", title: "Verken Bethlehem", icon: "🏘️", stars: 10,
    intro: "Lucas 2:15-20 — de herders vonden Maria en Jozef en de baby in de kribbe, en vertelden het woord door.",
    steps: [
      { t: "d", who: "Jij", text: "Ik ben een kind in Bethlehem en vanavond praat iedereen over iets Geweldigs. Laten we de straatjes verkennen!" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 5, time: 25 }, text: "Tik op de gloeiende straatstenen om het stadje te verkennen!" },
      { t: "d", who: "Jij", text: "Voorbij de markt, voorbij de put... iedereen fluistert over een licht op de heuvels en een lied in de lucht!" }
    ]
  },
  "kd-help": {
    id: "kd-help", title: "Help een Buurvrouw", icon: "🤝", stars: 10, piece: "child",
    intro: "Lucas 10:25-37 — Jezus vertelde de gelijkenis van de Barmhartige Samaritaan: heb je naaste lief als jezelf.",
    steps: [
      { t: "d", who: "Jij", text: "Oude weduwe Hanna sjouwt een zware waterkruik. In ons stadje helpen we elkaar. Wat kan ik doen?" },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Wat is het aardigst om te doen voor een buur die hulp nodig heeft?", options: ["Om haar lachen", "Haar last helpen dragen", "Haar kruik verstoppen"], answer: 1, note: "Lucas 10:27 — 'Heb je naaste lief als jezelf.'", ref: "Lucas 10:27", verse: "\"...heb uw naaste lief als uzelf.\" — Lucas 10:27" },
        { q: "Jezus leerde ons onze naaste lief te hebben als wie?", options: ["Als onszelf", "Als een vreemde", "Als een chagrijnige geit"], answer: 0, note: "Het op een na grootste gebod is je naaste liefhebben als jezelf (Matteüs 22:39).", ref: "Matteüs 22:39", verse: "\"...heb uw naaste lief als uzelf.\" — Matteüs 22:39" },
        { q: "Hoe behandelnden de mensen Maria en Jozef in de herberg?", options: ["Ze gaven hun allemaal kamers", "Er was geen plaats voor hen", "Ze gooiden een feest"], answer: 1, note: "Lucas 2:7 — de herberg was vol, dus verbleven ze in de stal.", ref: "Lucas 2:7", verse: "\"...omdat er geen plaats was in de herberg.\" — Lucas 2:7" }
      ] }, text: "Beantwoord de vragen over vriendelijkheid!" },
      { t: "d", who: "Jij", text: "\"Dank je wel, kind!\" zei ze. Vriendelijkheid maakt Bethlehem mooier — vooral op zo'n nacht." }
    ]
  },
  "kd-follow": {
    id: "kd-follow", title: "Volg de Ster", icon: "🌟", stars: 12,
    intro: "Matteüs 2:9-10 — de ster ging voor de wijzen uit en ze waren overgelukkig toen hij stilstond boven het kind.",
    steps: [
      { t: "d", who: "Jij", text: "Kijk omhoog! De hele hemel staat vol een grote ster en een helder lied daalt neer uit de heuvels. Iedereen volgt het!" },
      { t: "game", game: "stars", scene: "town", cfg: { rounds: 6, time: 30 }, text: "Vind in elke ronde de gloeiende pulserende ster voordat het lied wegsterft!" },
      { t: "d", who: "Jij", text: "In de stal vonden we een baby in een kribbe, en engelen die zongen erboven. De mooiste kerst ooit!" }
    ]
  },
  "kd-tell": {
    id: "kd-tell", title: "Vertel het Iedereen!", icon: "📣", stars: 12,
    intro: "Matteüs 28:19-20 — Jezus zei: 'Ga dan heen en maak alle volken tot mijn discipelen... Ik ben met u allen dagen.'",
    steps: [
      { t: "d", who: "Jij", text: "Ik rende naar huis en vertelde mijn hele familie over de baby in de stal! Nu weet iedereen in Bethlehem het. Het goede nieuws doorvertellen is belangrijk." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Wat zei Jezus tegen zijn volgelingen?", options: ["Ga heen en maak alle volken tot discipelen", "Houd het geheim", "Vertel het alleen aan koningen"], answer: 0, note: "Matteüs 28:19 — 'Ga dan heen en maak alle volken tot mijn discipelen...'", ref: "Matteüs 28:19", verse: "\"Ga dan heen en maak alle volken tot mijn discipelen en doop hen...\" — Matteüs 28:19" },
        { q: "Welke belofte gaf Jezus hun?", options: ["Ik ben met u alle dagen", "Ik bel u later nog", "Breng me lekkers"], answer: 0, note: "Matteüs 28:20 — 'Ik ben met u allen dagen, tot de voleinding van de wereld.'", ref: "Matteüs 28:20", verse: "\"...Ik ben met u allen dagen, tot de voleinding van de wereld.\" — Matteüs 28:20" },
        { q: "Wie vertelde het nieuws die nacht in Bethlehem door?", options: ["De herders", "Niemand", "Alleen de koning"], answer: 0, note: "Lucas 2:17-18 — de herders vertelden het voort en iedereen verwonderde zich.", ref: "Lucas 2:17-18", verse: "\"...de herders... vertelden het woord voort over wat hun over dit kind gezegd was.\" — Lucas 2:17" }
      ] }, text: "Beantwoord de vragen over het doorvertellen van goed nieuws!" },
      { t: "d", who: "Jij", text: "Ik vertel het iedereen die ik tegenkom. Dit nieuws is te goed om voor mezelf te houden!" }
    ]
  },
  "kd-worship": {
    id: "kd-worship", title: "Kom en Zie", icon: "🏃", stars: 12,
    intro: "Lucas 2:15-16 — de herders haastten zich en vonden Maria en Jozef, en de baby liggende in de kribbe.",
    steps: [
      { t: "d", who: "Jij", text: "De herders renden door de straten roepend: 'Kom en zie!' Ik pakte mijn jas en rende met hen mee naar de stal!" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tik de gloeiende stenen op volgorde om met de herders naar de stal te rennen!" },
      { t: "d", who: "Jij", text: "Daar was de baby, precies zoals ze zeiden! Ik knielde ook neer. Kom en zie — de Heiland is geboren!" }
    ]
  }
};
