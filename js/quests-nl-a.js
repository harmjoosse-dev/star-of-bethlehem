export const QUESTS_NL_A = {
  "wm-star": {
    id: "wm-star", title: "Een Nieuwe Ster", icon: "🌟", stars: 10, piece: "star",
    intro: "Matteüs 2:1-2 — wijzen uit het oosten kwamen naar Jeruzalem en vroegen: 'Waar is de pasgeboren koning van de Joden? Wij hebben zijn ster gezien...'",
    steps: [
      { t: "d", who: "Melchior", text: "Ver in het oosten bestudeer ik elke nacht de sterrenhemel. Vanavond... een nieuwe ster! Ik heb zoiets nog nooit gezien — hij gloeit en pulseert!" },
      { t: "game", game: "stars", scene: "desert", cfg: { rounds: 6, time: 25 }, text: "Vind de nieuwe ster — hij gloeit en pulseert! 6 rondes, één timer!" },
      { t: "d", who: "Melchior", text: "De oude geschriften zeggen dat wanneer deze ster verschijnt, er een grote koning geboren wordt in het land van Juda. Ik moet gaan kijken!" }
    ]
  },
  "wm-desert": {
    id: "wm-desert", title: "Door de Woestijn", icon: "🐫", stars: 10,
    intro: "De weg vanuit het oosten gaat door woestijnen en bergen — reizigers volgen 's nachts de sterren en rusten overdag.",
    steps: [
      { t: "d", who: "Melchior", text: "Onze kamelen dragen waterzakken en proviand. Overdag volgen we de schaduw; 's nachts volgen we de sterren. De woestijn is prachtig maar verraderlijk." },
      { t: "game", game: "path", scene: "desert", cfg: { tiles: 6, time: 30 }, text: "Tik de gloeiende stenen op volgorde om het woestijnpad te vinden!" },
      { t: "d", who: "Melchior", text: "Kijk — een stad voor ons! Jeruzalem, de stad van koning Herodes. Laten we vragen waar de pasgeboren koning is." }
    ]
  },
  "wm-herod": {
    id: "wm-herod", title: "Koning Herodes", icon: "🤴", stars: 12,
    intro: "Matteüs 2:3-8 — toen koning Herodes hoorde van de nieuwe koning, schrok hij en vroeg de hogepriesters waar de Christus geboren moest worden.",
    steps: [
      { t: "d", who: "Melchior", text: "Koning Herodes ontvangt ons in zijn paleis. Hij is vriendelijk — maar zijn ogen kijken bezorgd. Hij wil weten waar de nieuwe koning is." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Waarom schrok koning Herodes toen de wijzen kwamen?", options: ["Hij was bang voor een nieuwe koning", "Hij was zijn kroon kwijt", "Zijn kameel was weggelopen"], answer: 0, note: "Matteüs 2:3 — 'Toen koning Herodes dit hoorde, schrok hij.'", ref: "Matteüs 2:3", verse: "\"Toen koning Herodes dit hoorde, schrok hij, en heel Jeruzalem met hem.\" — Matteüs 2:3" },
        { q: "Aan wie vroeg Herodes waar de Christus geboren moest worden?", options: ["Aan de hogepriesters en schriftgeleerden", "Aan zijn kok", "Aan de stadsomroeper"], answer: 0, note: "Matteüs 2:4 — hij riep de hogepriesters en schriftgeleerden bij elkaar.", ref: "Matteüs 2:4", verse: "\"...hij riep alle hogepriesters en schriftgeleerden van het volk bij elkaar en vroeg hun waar de Messias geboren moest worden.\" — Matteüs 2:4" },
        { q: "Wat zei Herodes tegen de wijzen?", options: ["Meld het mij, dan ga ik ook Hem aanbidden", "Ga meteen naar huis", "Blijf hier eten"], answer: 0, note: "Matteüs 2:8 — in het geheim wilde hij het kind zelf vinden.", ref: "Matteüs 2:8", verse: "\"...stuurde hen naar Bethlehem en zei: 'Ga het kind zorgvuldig zoeken... rapporteer het mij, zodat ik ook kan gaan Hem aanbidden.'\" — Matteüs 2:8" }
      ] }, text: "Beantwoord de vragen over koning Herodes!" },
      { t: "d", who: "Melchior", text: "We danken de koning beleefd. Maar we zullen het kind aanbidden waar de Schriften het zeggen — in Bethlehem." }
    ]
  },
  "wm-scholars": {
    id: "wm-scholars", title: "De Schriftgeleerden", icon: "📜", stars: 12,
    intro: "Matteüs 2:5-6 — de geleerden antwoordden: 'Te Bethlehem in Judea, want zo staat het geschreven door de profeet...'",
    steps: [
      { t: "d", who: "Melchior", text: "De schriftgeleerden rollen de boekrollen open. Ze lezen de profeet Micha hardop, woord voor woord." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Welke profeet voorzegde dat er een heerser uit Bethlehem zou komen?", options: ["Jesaja", "Micha", "Jona"], answer: 1, note: "Micha 5:2 — 'uit jou zal Mij voortkomen die Heerser zal zijn over Israël.'", ref: "Micha 5:2", verse: "\"Maar uit jou, Bethlehem Efrata, zal Mij voortkomen die Heerser zal zijn over Israël.\" — Micha 5:2" },
        { q: "Wat zeiden de geleerden over Bethlehem?", options: ["Het is klein maar uitverkoren", "Het is de grootste stad", "Het ligt op de maan"], answer: 0, note: "Micha 5:2 — Bethlehem was 'klein onder de geslachten van Juda', toch uitverkoren.", ref: "Micha 5:2", verse: "\"...toch ben jij klein onder de geslachten van Juda; uit jou zal Mij voortkomen die Heerser zal zijn over Israël.\" — Micha 5:2" },
        { q: "Waar zouden de geleerden het kind vinden?", options: ["Te Bethlehem in Judea", "In een paleis in Rome", "In een tempel in Egypte"], answer: 0, note: "Matteüs 2:5-6 — 'Te Bethlehem in Judea, want zo staat het geschreven door de profeet.'", ref: "Matteüs 2:5-6", verse: "\"'Te Bethlehem in Judea,' antwoordden zij, 'want zo staat het geschreven door de profeet...'\" — Matteüs 2:5-6" }
      ] }, text: "Beantwoord de vragen van de geleerden!" },
      { t: "d", who: "Melchior", text: "Bethlehem! Onze ster heeft op ons gewacht. Vooruit — haast u!" }
    ]
  },
  "wm-stable": {
    id: "wm-stable", title: "De Stal", icon: "⭐", stars: 12, piece: "stable",
    intro: "Matteüs 2:9-10 — de ster ging voor hen uit, tot hij stilstond boven de plaats waar het kind was, en zij waren vervuld van grote vreugde.",
    steps: [
      { t: "d", who: "Melchior", text: "We verlaten Jeruzalem en kijken naar de hemel. De ster gaat voor ons uit... en dan stopt hij, precies boven een kleine stal!" },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 6, time: 30 }, text: "Vind de ster die boven de stal stopt — hij gloeit en pulseert!" },
      { t: "d", who: "Melchior", text: "Daar — de ster hangt boven de staldeur. Dit is de plaats waarover de profeten spraken!" }
    ]
  },
  "wm-gifts": {
    id: "wm-gifts", title: "De Cadeaus", icon: "🎁", stars: 15, piece: "wiseman",
    intro: "Matteüs 2:11 — toen zij het huis binnenkwamen, zagen zij het kind met Maria, zijn moeder, en zij vielen neer en aanbaden Hem.",
    steps: [
      { t: "d", who: "Melchior", text: "Binnen in de stal vinden we Maria, Jozef en een baby in een kribbe. We knielen neer en openen onze schatten." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "Welke drie cadeaus brachten de wijzen mee?", options: ["Goud, wierook en mirre", "Brood, kaas en wijn", "Speelgoed"], answer: 0, note: "Matteüs 2:11 — goud voor een koning, wierook voor de eredienst, mirre werd in koninklijke begrafenissen gebruikt.", ref: "Matteüs 2:11", verse: "\"En zij openden hun schatten en brachten Hem goud, wierook en mirre als cadeaux.\" — Matteüs 2:11" },
        { q: "Waarom was goud een passend cadeau?", options: ["Het is een cadeau voor een koning", "Het is lekker", "Het gloeit in het donker"], answer: 0, note: "Goud gaf men aan koningen — het kind is de Koning der koningen.", ref: "Matteüs 2:11", verse: "\"En zij openden hun schatten en brachten Hem goud, wierook en mirre als cadeaus.\" — Matteüs 2:11" },
        { q: "Wat deden de wijzen toen zij het kind zagen?", options: ["Ze knielden neer en aanbaden Hem", "Ze gingen winkelen", "Ze deden een dutje"], answer: 0, note: "Matteüs 2:11 — 'zij vielen neer en aanbaden Hem.'", ref: "Matteüs 2:11", verse: "\"Toen zij het huis binnenkwamen, zagen zij het kind met zijn moeder Maria, en zij vielen neer en aanbaden Hem.\" — Matteüs 2:11" }
      ] }, text: "Beantwoord de vragen over de cadeaus!" },
      { t: "d", who: "Melchior", text: "We laten onze cadeaus achter en gaan naar huis via een andere weg, zoals in een droom gewaarschuwd. Wat een nacht!" }
    ]
  },

  "sh-angel": {
    id: "sh-angel", title: "De Boodschap van de Engel", icon: "😇", stars: 10, piece: "shepherd",
    intro: "Lucas 2:8-14 — herders verbleven in het veld en hielden 's nachts de wacht over hun kudde.",
    steps: [
      { t: "d", who: "Herder", text: "We hielden 's nachts onze kudde in de gaten op deze heuvels, toen plotseling de hemel vol licht stond en een engel voor ons stond!" },
      { t: "d", who: "Engel", text: "\"Vreest niet! Ik breng u een goede boodschap van grote blijdschap: heden is u in de stad van David een Heiland geboren, namelijk Christus de Here!\"" },
      { t: "d", who: "Herder", text: "En de engel zei: \"Gij zult een kindje vinden, in doeken gewikkeld en liggende in een kribbe.\" Toen zong de hele hemel!" },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "De hemel zit vol sterren — vind in elke ronde de ster die gloeit en pulseert!" }
    ]
  },
  "sh-lantern": {
    id: "sh-lantern", title: "Verlicht de Weg", icon: "🏮", stars: 10,
    intro: "Lucas 2:15 — toen de engelen van hen waren heengegaan, zeiden de herders: 'Laten wij naar Bethlehem gaan.'",
    steps: [
      { t: "d", who: "Herder", text: "\"Laten wij recht naar Bethlehem toegaan,\" zeiden we tegen elkaar. Het is nacht en donker, dus we steken onze lantaarns aan en volgen het pad." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Tik de lantaarnstenen op volgorde om het pad naar Bethlehem te verlichten!" },
      { t: "d", who: "Herder", text: "Daar is het — een kleine stal met een warm licht erin. Gauw erheen!" }
    ]
  },
  "sh-flock": {
    id: "sh-flock", title: "Verzamel de Kudde", icon: "🐑", stars: 12,
    intro: "Lucas 2:8, 17-20 — de herders haastten zich naar de baby en vertelden iedereen wat over dit kind gezegd was.",
    steps: [
      { t: "d", who: "Herder", text: "Nadat de engelen waren weggegaan, controleerden we of elk schaap veilig was voordat we gingen slapen. Een herder laat nooit één achter." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "De schapen dwalen rond! Tik op elk schaap om de kudde bij elkaar te brengen." },
      { t: "d", who: "Herder", text: "Allemaal geteld. Eén, twee, drie... allemaal veilig. Nu kunnen we in vrede rusten." }
    ]
  },
  "sh-sky": {
    id: "sh-sky", title: "Een Hemel vol Engelen", icon: "🌌", stars: 12,
    intro: "Lucas 2:13 — plotseling verscheen er een grote schare van het hemelse heir bij de engel, die God loofde.",
    steps: [
      { t: "d", who: "Herder", text: "Eén engel werd er velen! De hele heuvel gloeide van hemels licht en gezang." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 6, time: 30 }, text: "Vind in elke ronde de heldere pulserende ster — doe mee met het hemelse lied!" },
      { t: "d", who: "Herder", text: "\"Ere zij God in de hoogste hemelen!\" We konden niet stoppen met zingen, helemaal naar Bethlehem toe." }
    ]
  },
  "sh-joy": {
    id: "sh-joy", title: "Goed Nieuws van Grote Blijdschap", icon: "🎉", stars: 12,
    intro: "Lucas 2:10-12 — de engel zei: 'Vreest niet... ik breng u goed nieuws... gij zult een kind vinden in een kribbe.'",
    steps: [
      { t: "d", who: "Herder", text: "Die nacht leerden we wat 'goed nieuws van grote blijdschap' echt betekent. Laten we de details van de engelenboodschap onthouden." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "Hoe noemde de engel het nieuws dat hij bracht?", options: ["Goed nieuws van grote blijdschap", "Een weerbericht", "Een boodschappenlijstje"], answer: 0, note: "Lucas 2:10 — 'goed nieuws dat grote blijdschap zal brengen voor heel het volk.'", ref: "Lucas 2:10", verse: "\"...ik verkondig u grote blijdschap voor het hele volk.\" — Lucas 2:10" },
        { q: "Welk teken gaf de engel de herders?", options: ["Een baby in doeken in een kribbe", "Een gouden kroon", "Een kaart van Rome"], answer: 0, note: "Lucas 2:12 — het teken was bescheiden: een baby in een kribbe.", ref: "Lucas 2:12", verse: "\"Dit zal u een teken zijn: gij zult een kind vinden, in doeken gewikkeld en liggende in een kribbe.\" — Lucas 2:12" },
        { q: "Waar werd de Heiland volgens de engel geboren?", options: ["In de stad van David", "In Rome", "Op een schip"], answer: 0, note: "Lucas 2:11 — 'heden is u in de stad van David een Heiland geboren.'", ref: "Lucas 2:11", verse: "\"Heden is u in de stad van David een Heiland geboren, namelijk Christus de Here.\" — Lucas 2:11" }
      ] }, text: "Beantwoord de vragen over de engelenboodschap!" },
      { t: "d", who: "Herder", text: "Grote blijdschap inderdaad. Kom, laten we dit gaan zien wat de Here ons heeft doen weten!" }
    ]
  },

  "lp-lost": {
    id: "lp-lost", title: "Het Verdwaalde Lammetje", icon: "🌙", stars: 10,
    intro: "Lucas 15:4 — de goede herder laat de negenennegentig schapen achter om het ene te zoeken dat verloren is.",
    steps: [
      { t: "d", who: "Klein Schaap", text: "Bèè! Ik dwaalde af om wat gras te eten aan de andere kant van de heuvel... en nu vind ik de weg terug niet. Het is zo donker!" },
      { t: "d", who: "Herder", text: "Kleine! Daar ben je. Volg mijn lantaarn, stap voor stap — niet te hard." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Volg de gloeiende hoefafdrukken terug naar de kudde!" },
      { t: "d", who: "Klein Schaap", text: "Bèè-bèè! Ik ben thuis! Ik beloof dat ik bij de kudde blijf." }
    ]
  },
  "lp-gather": {
    id: "lp-gather", title: "Verzamel de Kudde", icon: "🐑", stars: 10, piece: "sheep",
    intro: "Johannes 10:11-15 — de goede herder geeft zijn leven voor de schapen en kent zijn schapen bij name.",
    steps: [
      { t: "d", who: "Klein Schaap", text: "O nee — een geluid in de struiken joeg iedereen uiteen! De andere schapen blèren over de hele heuvel." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 7, time: 30 }, text: "Tik op elk schaap om de kudde weer bij elkaar te brengen!" },
      { t: "d", who: "Klein Schaap", text: "We zijn weer samen. De beste kudde van heel Bethlehem! Bèè!" }
    ]
  },
  "lp-cozy": {
    id: "lp-cozy", title: "Een Warm Plekje", icon: "🧶", stars: 10,
    intro: "Lucas 2:6-7 — toen de tijd daar was, baarde Maria haar eerstgeboren zoon en legde Hem in een kribbe.",
    steps: [
      { t: "d", who: "Klein Schaap", text: "Vanavond is bijzonder. Zelfs wij schapen merken dat er iets moois gebeurt in het stadje beneden." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "Waar is Jezus geboren?", options: ["In een paleis", "In een stal in Bethlehem", "In het Romeinse senaat"], answer: 1, note: "Lucas 2:7 zegt dat Jezus in Bethlehem geboren werd en in een kribbe gelegd werd, omdat er geen plaats was in de herberg.", ref: "Lucas 2:6-7", verse: "\"...zij baarde haar eerstgeboren zoon, wikkelde Hem in doeken en legde Hem in een kribbe, omdat er voor hen geen plaats was in het nachtverblijf.\" — Lucas 2:7" },
        { q: "Waarin werd Jezus gelegd nadat Hij geboren was?", options: ["In een zacht bed", "In een kribbe", "In een kruiwagen"], answer: 1, note: "Een kribbe is de voerbak voor dieren — bescheiden, maar warm met stro.", ref: "Lucas 2:7, 12", verse: "\"...gij zult een kind vinden, in doeken gewikkeld en liggende in een kribbe.\" — Lucas 2:12" },
        { q: "Wie kwamen er die nacht bij Jezus in de stal kijken?", options: ["Herders en wijzen", "Romeinse soldaten", "Snoepverkopers"], answer: 0, note: "Lucas 2:15-20 vertelt over de herders; Matteüs 2:1-12 over de wijzen uit het oosten.", ref: "Lucas 2:15 / Matteüs 2:1", verse: "\"Toen de engelen van hen waren heengegaan... zeiden de herders: 'Laten wij naar Bethlehem gaan...'\" — Lucas 2:15" }
      ] }, text: "Beantwoord deze vragen over de eerste kerstnacht!" },
      { t: "d", who: "Klein Schaap", text: "Vannacht droom ik van sterren. Welterusten, Bethlehem!" }
    ]
  },
  "lp-voice": {
    id: "lp-voice", title: "De Stem van de Herder", icon: "🔊", stars: 12,
    intro: "Johannes 10:3-5 — de schapen horen de stem van de herder; hij roept zijn eigen schapen bij name en leidt ze naar buiten.",
    steps: [
      { t: "d", who: "Klein Schaap", text: "Soms wordt de kudde zenuwachtig. Maar als onze herder roept, kennen we zijn stem — en we volgen, allemaal." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "Wiens stem volgen de schapen?", options: ["De stem van hun herder", "Iedere vreemde", "Een kraai"], answer: 0, note: "Johannes 10:5 — schapen volgen nooit een vreemde, want ze kennen zijn stem niet.", ref: "Johannes 10:5", verse: "\"...de schapen luisteren naar zijn stem. Hij roept zijn eigen schapen bij name en leidt ze naar buiten... de schapen volgen hem, omdat zij zijn stem kennen.\" — Johannes 10:4-5" },
        { q: "Wat doet de herder voor zijn schapen?", options: ["Hij geeft zijn leven voor hen", "Hij verstopt zich voor hen", "Hij verkoopt hen"], answer: 0, note: "Johannes 10:11 — 'De goede herder geeft zijn leven voor de schapen.'", ref: "Johannes 10:11", verse: "\"De goede herder geeft zijn leven voor de schapen.\" — Johannes 10:11" },
        { q: "Wat zei Jezus over zijn schapen?", options: ["Mijn schapen horen mijn stem en Ik ken ze", "Schapen zijn dom", "Ik vergeet hun namen"], answer: 0, note: "Johannes 10:27 — 'Mijn schapen luisteren naar mijn stem; Ik ken ze, en zij volgen Mij.'", ref: "Johannes 10:27", verse: "\"Mijn schapen luisteren naar mijn stem; Ik ken ze, en zij volgen Mij.\" — Johannes 10:27" }
      ] }, text: "Beantwoord de vragen over de herder en zijn schapen!" },
      { t: "d", who: "Klein Schaap", text: "Bèè! Daar roept hij — kudde, laten we gaan! Ik ken zijn stem altijd." }
    ]
  },
  "lp-star": {
    id: "lp-star", title: "Droom van Sterren", icon: "🌠", stars: 12,
    intro: "Lucas 15:6 — de herder verheugt zich als het verloren schaap gevonden is: 'Weest verheugd met mij; ik heb mijn verloren schaap gevonden.'",
    steps: [
      { t: "d", who: "Klein Schaap", text: "Vannacht hangt de hemel boven de heuvels vol sterren. Ik doe een wens op de helderste." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "Vind in elke ronde de gloeiende pulserende ster voordat de timer afloopt!" },
      { t: "d", who: "Klein Schaap", text: "Wens gedaan! Bèè... welterusten, sterrenhemel van Bethlehem." }
    ]
  }
};
