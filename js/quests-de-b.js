export const QUESTS_DE_B = {
  "my-road": {
    id: "my-road", title: "Der lange Weg", icon: "🛣️", stars: 10,
    intro: "Lukas 2:1-5 — in jenen Tagen ging ein Befehl vom Kaiser Augustus aus, dass alle Welt sich schätzen lassen solle.",
    steps: [
      { t: "d", who: "Maria", text: "Josef und ich reisten von Nazaret nach Bethlehem, der Stadt Davids, weil er zum Haus und Geschlecht Davids gehörte, um sich mit Maria schätzen zu lassen." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Warum gingen Maria und Josef nach Bethlehem?", options: ["Um sich für die Volkszählung einschreiben zu lassen", "Für einen Urlaub", "Um bei einem Festmahl zu sein"], answer: 0, note: "Lukas 2:4-5 — Josef ging hinauf von Galiläa, aus der Stadt Nazaret, nach Judäa, in die Stadt Davids, die Bethlehem heißt.", ref: "Lukas 2:4-5", verse: "\"…ging auch hinauf von Galiläa, aus der Stadt Nazaret, nach Judäa in die Stadt Davids, die da heißt Bethlehem.\" — Lukas 2:4" },
        { q: "Wer war Marias Mann?", options: ["Josef", "Petrus", "Julius Caesar"], answer: 0, note: "Maria war Josef verlobt, einem Nachkommen Davids (Lukas 1:27).", ref: "Lukas 1:27", verse: "\"…verlobt war sie einem Mann, mit Namen Josef, vom Haus David.\" — Lukas 1:27" },
        { q: "Wie weit war Nazaret ungefähr von Bethlehem entfernt?", options: ["Etwa 140 km zu Fuß", "5 Minuten mit dem Auto", "Über den Ozean"], answer: 0, note: "Der Weg von Nazaret nach Bethlehem ist etwa 140 km — eine mehrtägige Wanderung mit einem Esel.", ref: "Lukas 2:4", verse: "\"So Josef auch hinauf … nach Bethlehem.\" — Lukas 2:4" }
      ] }, text: "Denke an die Reise — beantworte diese Fragen!" },
      { t: "d", who: "Maria", text: "Der Weg war lang und staubig, aber jeder Schritt brachte uns näher an Gottes Plan." }
    ]
  },
  "my-rest": {
    id: "my-rest", title: "Ein Platz zum Ausruhen", icon: "🤰", stars: 12, piece: "mary",
    intro: "Lukas 2:6-7 — ‚als die Zeit erfüllt war, gebar sie ihren ersten Sohn‘… weil in der Herberge kein Platz für sie war.",
    steps: [
      { t: "d", who: "Maria", text: "Wir kamen am Abend in Bethlehem an, aber die Herberge war voll — jede Tür war für uns verschlossen. Wo sollten wir hin?" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tippe die offenen Türen in der richtigen Reihenfolge, um einen Platz zum Ausruhen zu finden!" },
      { t: "d", who: "Maria", text: "Schließlich fand ein freundlicher Mann einen Stall für uns. Es war bescheiden, aber warm, und es gab Stroh für ein Bett. Danke, Gott." }
    ]
  },
  "my-song": {
    id: "my-song", title: "Ein Wiegenlied der Mutter", icon: "🎵", stars: 12,
    intro: "Lukas 2:7, 13-14 — sie wickelte ihn in Windeln und legte ihn in eine Krippe… und die Engel lobten Gott.",
    steps: [
      { t: "d", who: "Maria", text: "In dieser Nacht brachte ich meinen Babyjungen zur Welt. Ich wickelte ihn in weiche Tücher und legte ihn in die Krippe, und ich sang ihm das sanfteste Wiegenlied zu." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Tippe in jeder Runde auf den leuchtenden, pulsierenden Stern, um ein Wiegenlied zu machen!" },
      { t: "d", who: "Maria", text: "Schhh, kleiner Liebling. Schlaf gut. Der ganze Himmel scheint über dir zu wachen." }
    ]
  },
  "my-angel": {
    id: "my-angel", title: "Der Engel Gabriel", icon: "😇", stars: 12,
    intro: "Lukas 1:26-38 — ‚Der Engel Gabriel wurde gesandt nach Nazaret‘… ‚Sei gegrüßt, du Holdselige!‘",
    steps: [
      { t: "d", who: "Maria", text: "Lang vor dieser Reise besuchte mich ein Engel in Nazaret und sagte mir, dass ich ein Kind bekäme. Ich sagte Ja zu Gottes Plan." },
      { t: "game", game: "quiz", scene: "day", cfg: { questions: [
        { q: "Welcher Engel besuchte Maria in Nazaret?", options: ["Gabriel", "Michael", "Ein Postbote"], answer: 0, note: "Lukas 1:26 — ‚Der Engel Gabriel wurde von Gott gesandt nach Nazaret.‘", ref: "Lukas 1:26", verse: "\"Im sechsten Monat aber wurde der Engel Gabriel von Gott gesandt in eine Stadt in Galiläa, die heißt Nazaret.\" — Lukas 1:26" },
        { q: "Welchen Namen sollte Maria ihrem Sohn geben?", options: ["Jesus", "Moses", "Zebra"], answer: 0, note: "Lukas 1:31 — ‚du wirst schwanger werden und einen Sohn gebären, und du sollst ihm den Namen Jesus geben.‘", ref: "Lukas 1:31", verse: "\"…du wirst schwanger werden und einen Sohn gebären, und du sollst ihm den Namen Jesus geben.\" — Lukas 1:31" },
        { q: "Wie war Maria, als sie dem Engel antwortete?", options: ["\"Ich bin des Herrn Magd; mir geschehe, wie du gesagt hast.\"", "\"Ich bin zu müde", "\"Frag jemand anderen\""], answer: 0, note: "Lukas 1:38 — Marias Ja zu Gott.", ref: "Lukas 1:38", verse: "\"Maria aber sprach: Siehe, ich bin des Herrn Magd; mir geschehe nach deinem Wort.\" — Lukas 1:38" }
      ] }, text: "Beantworte die Fragen über den Engel Gabriel!" },
      { t: "d", who: "Maria", text: "\"Ich bin des Herrn Magd\" — ich antwortete. Und alles kam wahr. Was für eine Nacht!" }
    ]
  },
  "my-dream": {
    id: "my-dream", title: "Ein Traum der Wunder", icon: "💭", stars: 12,
    intro: "Jesaja 7:14 — ‚Siehe, die Jungfrau wird schwanger sein und einen Sohn gebären‘ — ein Zeichen, das Gott selbst gab.",
    steps: [
      { t: "d", who: "Maria", text: "In dieser heiligen Nacht träumte ich von Sternen, Engeln und einer Krippe voller Licht. Alles fühlte sich wie ein Traum an — ein schöner, heiliger Traum." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Welches alttestamentliche Zeichen sagte voraus, dass die Jungfrau einen Sohn gebären würde?", options: ["Immanuel — ‚Gott mit uns‘", "Ezekiel", "Barnabas"], answer: 0, note: "Jesaja 7:14 und Matthäus 1:23 — der Sohn sollte Immanuel heißen, ‚Gott mit uns‘.", ref: "Jesaja 7:14", verse: "\"Darum wird euch der Herr selbst ein Zeichen geben: Siehe, die Jungfrau wird schwanger sein und einen Sohn gebären, den wird sie nennen Immanuel.\" — Jesaja 7:14" },
        { q: "Wer sollte Josef in einem Traum sagen, dass er Maria heiraten solle?", options: ["Ein Engel des Herrn", "Ein Fremder", "Ein Glückskeks"], answer: 0, note: "Matthäus 1:20-21 — ein Engel des Herrn erschien Josef im Traum.", ref: "Matthäus 1:20-21", verse: "\"…erschien ihm ein Engel des Herrn im Traum und sprach: Josef, du Sohn Davids … nimm Maria zu dir, deine Frau! Denn was in ihr ist, das ist vom Heiligen Geist.\" — Matthäus 1:20-21" },
        { q: "Was bedeutet der Name ‚Jesus‘?", options: ["Der Herr rettet", "Lucky star", "Kleines Schaf"], answer: 0, note: "Matthäus 1:21 — ‚Jesus‘ bedeutet ‚der Herr rettet‘.", ref: "Matthäus 1:21", verse: "\"…du sollst ihm den Namen Jesus geben; denn er wird sein Volk retten von ihren Sünden.\" — Matthäus 1:21" }
      ] }, text: "Beantworte die Fragen über den Traum!" },
      { t: "d", who: "Maria", text: "Ein Traum wurde wahr. Gott ist mit uns — Immanuel!" }
    ]
  },

  "jo-doors": {
    id: "jo-doors", title: "An die Türen klopfen", icon: "🚪", stars: 10,
    intro: "Matthäus 2:18-25 und Lukas 2:4-7 — Josef zog mit Maria nach Bethlehem; dort fand er keine Herberge.",
    steps: [
      { t: "d", who: "Josef", text: "Ich klopfte an Tür nach Tür in Bethlehem und fragte höflich, ob es für eine hochschwangere Frau einen Platz gäbe. Alle waren voll wegen der Volkszählung. Ich musste in Ruhe bleiben." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Was war Josefs Beruf?", options: ["Zimmermann", "Fischer", "Löwenbändiger"], answer: 0, note: "Markus 6:3 nennt ihn ‚den Zimmermann‘ — ‚Ist dieser nicht der Zimmermann, Marias Sohn?‘", ref: "Markus 6:3", verse: "\"Ist dieser nicht der Zimmermann, Marias Sohn …?\" — Markus 6:3" },
        { q: "Warum konnten sie in der Herberge nicht übernachten?", options: ["Die Herberge war voll — kein Platz für sie", "Sie hatten geschlossen für Renovierung", "Sie hatten einen Skiurlaub gebucht"], answer: 0, note: "Lukas 2:7 — ‚weil in der Herberge kein Platz für sie war.‘", ref: "Lukas 2:7", verse: "\"…weil in der Herberge kein Platz für sie war.\" — Lukas 2:7" },
        { q: "Wo übernachteten Maria und Josef schließlich?", options: ["In einem Stall", "Unter einer Brücke", "In einem Baumhaus"], answer: 0, note: "Lukas 2:7 — ‚legte sie ihn in eine Krippe, weil … kein Platz in der Herberge war.‘", ref: "Lukas 2:7", verse: "\"…legte ihn in eine Krippe.\" — Lukas 2:7" }
      ] }, text: "Beantworte die Fragen über Josefs Suche!" },
      { t: "d", who: "Josef", text: "Schließlich fand jemand einen Stall. Nicht glamourös — aber warm und sicher. Gott sorgte auf seine Weise." }
    ]
  },
  "jo-manger": {
    id: "jo-manger", title: "Die Krippe bauen", icon: "🪵", stars: 12,
    intro: "Lukas 2:7, 16 — sie legte ihn in eine Krippe… und sie gebar ihren ersten Sohn.",
    steps: [
      { t: "d", who: "Josef", text: "Die Krippe war bereit, und Maria legte ihr Baby hinein; die Hirten fanden genau das, was wir später sahen." },
      { t: "game", game: "path", scene: "stable", cfg: { tiles: 5, time: 25 }, text: "Platziere Stroh und Holz in der richtigen Reihenfolge, um die Krippe zu bauen!" },
      { t: "d", who: "Josef", text: "Es ist fertig. Eine einfache Krippe, gemacht mit Liebe. Unser kleiner König verdient das Beste, was wir geben können — und das ist das." }
    ]
  },
  "jo-watch": {
    id: "jo-watch", title: "Wache halten", icon: "🌙", stars: 12, piece: "joseph",
    intro: "Matthäus 2:13-15 — ein Engel des Herrn erschien Josef im Traum und sagte: ‚Steh auf, nimm das Kindlein und seine Mutter und flieh nach Ägypten.‘",
    steps: [
      { t: "d", who: "Josef", text: "Diese Nacht hielt ich Wache über dem Stall. Die Sterne schienen heller als je zuvor, und ich wusste, dass etwas Heiliges hier war." },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 5, time: 25 }, text: "Finde in jeder Runde den leuchtenden, pulsierenden Stern, der über dem Stall wacht!" },
      { t: "d", who: "Josef", text: "Ich werde mein Leben geben, um diesen Jungen zu beschützen. Schlaf gut, kleiner König. Schlaf gut, Maria. Schlaf gut, kleiner Liebling." }
    ]
  },
  "jo-dream": {
    id: "jo-dream", title: "Ein Traum und ein Versprechen", icon: "💫", stars: 12,
    intro: "Matthäus 1:18-24 — die Geburt Jesu Christi geschah aber so: Als Maria, seine Mutter, Josef verlobt war…",
    steps: [
      { t: "d", who: "Josef", text: "Bevor das Baby kam, hatte ich einen Traum. Ein Engel des Herrn erschien mir und sagte mir, ich solle Maria nicht verlassen — das Kind in ihr sei vom Heiligen Geist." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Warum wollte Josef Maria im Geheimen verlassen?", options: ["Weil sie schwanger war und er dachte, es sei nicht sein Kind", "Weil sie schnarchte", "Weil es Dienstag war"], answer: 0, note: "Matthäus 1:19 — ‚Josef aber, ihr Mann, der gerecht war und sie nicht beschämen wollte, gedachte, sie heimlich zu verlassen.‘", ref: "Matthäus 1:19-20", verse: "\"…dachte er daran, sie heimlich zu verlassen. Als er aber dies erwog, siehe, da erschien ihm ein Engel des Herrn im Traum…\" — Matthäus 1:19-20" },
        { q: "Was sagte der Engel Josef im Traum?", options: ["Nimm Maria zu dir — das Kind ist vom Heiligen Geist", "Geh nach Rom sofort", "Verkaufe dein Haus"], answer: 0, note: "Matthäus 1:20 — ‚…fürchte dich nicht, Maria, deine Frau, heimzuführen, denn was in ihr ist, das ist vom Heiligen Geist.‘", ref: "Matthäus 1:20", verse: "\"…fürchte dich nicht, Maria zu dir zu nehmen, deine Frau; denn was in ihr ist, das ist vom Heiligen Geist.\" — Matthäus 1:20" },
        { q: "Was tat Josef, als er aufwachte?", options: ["Er tat, was der Engel gesagt hatte, und nahm seine Frau zu sich", "Er ging wieder schlafen", "Er backte einen Kuchen"], answer: 0, note: "Matthäus 1:24 — ‚Da stand Josef auf vom Schlaf und tat, wie ihm der Engel des Herrn befohlen hatte.‘", ref: "Matthäus 1:24", verse: "\"Da stand Josef auf vom Schlaf und tat, wie ihm der Engel des Herrn befohlen hatte, und nahm seine Frau zu sich.\" — Matthäus 1:24" }
      ] }, text: "Beantworte die Fragen über Josefs Traum!" },
      { t: "d", who: "Josef", text: "Träume können Gottes Art sein, zu uns zu sprechen. Ich bin froh, dass ich zugehört habe." }
    ]
  },
  "jo-egypt": {
    id: "jo-egypt", title: "Flucht nach Ägypten", icon: "🌅", stars: 12,
    intro: "Matthäus 2:13-15, 19-23 — ‚steh auf, nimm das Kindlein und seine Mutter und flieh nach Ägypten‘… und kehre zurück nach Nazaret.",
    steps: [
      { t: "d", who: "Josef", text: "Nach den Weisen hatte ich einen weiteren Traum: ‚Steh auf, nimm das Kind und seine Mutter und flieh nach Ägypten.‘ Herodes wollte das Kind töten. Wir machten uns in der Nacht auf den Weg." },
      { t: "game", game: "quiz", scene: "desert", cfg: { questions: [
        { q: "Wohin befahl der Engel Josef im Traum zu fliehen?", options: ["Nach Ägypten", "Nach Rom", "Zu einem Strandurlaub"], answer: 0, note: "Matthäus 2:13 — ‚steh auf, nimm das Kindlein und seine Mutter und flieh nach Ägypten.‘", ref: "Matthäus 2:13", verse: "\"…steh auf, nimm das Kindlein und seine Mutter und flieh nach Ägypten und bleib dort, bis ich dir’s sage.\" — Matthäus 2:13" },
        { q: "Welchen alttestamentlichen Ruf erfüllte diese Flucht?", options: ["‚Aus Ägypten habe ich meinen Sohn gerufen‘", "Ägypten ist weit weg", "Ägypten hat schöne Pyramiden"], answer: 0, note: "Matthäus 2:15 zitiert Hosea 11:1 — ‚Aus Ägypten habe ich meinen Sohn gerufen.‘", ref: "Hosea 11:1", verse: "\"…damit erfüllt würde, was der Herr durch den Propheten gesagt hat: ‚Aus Ägypten habe ich meinen Sohn gerufen.‘\" — Matthäus 2:15" },
        { q: "Wohin gingen sie, nachdem Herodes gestorben war?", options: ["Nach Nazaret in Galiläa", "Nach Bethlehem wieder, in ein Hotel", "Nach Jerusalem"], answer: 0, note: "Matthäus 2:22-23 — ‚…ging er hin und wohnte in einer Stadt namens Nazaret.‘", ref: "Matthäus 2:23", verse: "\"…ging er hin und wohnte in einer Stadt mit Namen Nazaret.\" — Matthäus 2:23" }
      ] }, text: "Beantworte die Fragen über die Flucht nach Ägypten!" },
      { t: "d", who: "Josef", text: "Gott beschützte uns durch alles hindurch. Ägypten war sicher — und dann konnten wir nach Hause, nach Nazaret, gehen." }
    ]
  },

  "an-sing": {
    id: "an-sing", title: "Singe die gute Nachricht", icon: "🎶", stars: 10, piece: "angel",
    intro: "Lukas 2:13-14 — ‚Und alsbald war da bei dem Engel die Menge der himmlischen Heerscharen, die lobten Gott und sprachen: Ehre sei Gott in der Höhe!‘",
    steps: [
      { t: "d", who: "Engel", text: "Gott gab mir eine wunderbare Botschaft zum Überbringen. Meine Stimme schloss sich dem ganzen himmlischen Heer an, und wir sangen: ‚Ehre sei Gott in der höchsten Höhe, und Friede auf Erden den Menschen seines Wohlgefallens!‘" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 25 }, text: "Finde in jeder Runde den pulsierenden Stern und erhebe das Lied der Engel!" },
      { t: "d", who: "Engel", text: "Was für ein Vergnügen! Ein Retter ist geboren — Christus der Herr!" }
    ]
  },
  "an-find": {
    id: "an-find", title: "Finde die Hirten", icon: "🐑", stars: 10,
    intro: "Lukas 2:8, 10-12 — ‚Fürchtet euch nicht! Denn siehe, ich verkündige euch große Freude…‘",
    steps: [
      { t: "d", who: "Engel", text: "Ich musste die Hirten auf den Feldern bei Bethlehem finden, die ihre Herden hüteten. Durch die Nacht ging ich also und rief, bis ich sie fand." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "Tippe auf die Schafe in den Feldern, um die Hirten zu finden, die über sie wachen!" },
      { t: "d", who: "Engel", text: "Dort sind sie, in tiefem Schlaf zwischen ihren Schafen. ‚Wacht auf, Hirten — ein Retter ist geboren!‘" }
    ]
  },
  "an-star": {
    id: "an-star", title: "Ein Stern ist geboren", icon: "⭐", stars: 12,
    intro: "Matthäus 2:2, 9-10 — ‚Wir haben seinen Stern gesehen…‘ — der Stern blieb über dem Ort stehen, wo das Kind war.",
    steps: [
      { t: "d", who: "Engel", text: "Über allem schwebt der Stern über dem Stall, wo das Christuskind liegt. Mein Werk ist getan — der Stern wird die weisen Männer aus dem Osten herleiten." },
      { t: "game", game: "quiz", scene: "night", cfg: { questions: [
        { q: "Was erschien am Himmel, um die Geburt Jesu zu begleiten?", options: ["Ein Komet", "Ein Stern", "Ein fliegendes Rentier"], answer: 1, note: "Matthäus 2:2 — ‚Wir haben seinen Stern im Osten gesehen.‘", ref: "Matthäus 2:2", verse: "\"Wir haben seinen Stern gesehen im Morgenland und sind gekommen, ihn anzubeten.\" — Matthäus 2:2" },
        { q: "Was sangen die Engel, als der Retter geboren wurde?", options: ["Ehre sei Gott in der Höhe", "Schlafe lange, König", "Die Schafe sind im Stall"], answer: 0, note: "Lukas 2:14 — ‚Ehre sei Gott in der Höhe und Friede auf Erden bei den Menschen seines Wohlgefallens.‘", ref: "Lukas 2:14", verse: "\"Ehre sei Gott in der Höhe und Friede auf Erden bei den Menschen seines Wohlgefallens.\" — Lukas 2:14" },
        { q: "Wer erzählte den Hirten zuerst von der Geburt?", options: ["Ein Engel", "Ein sprechendes Kamel", "Ein Ladenbesitzer"], answer: 0, note: "Lukas 2:10 — der Engel verkündete den Hirten die gute Nachricht.", ref: "Lukas 2:10", verse: "\"Der Engel aber sprach zu ihnen: Fürchtet euch nicht! Siehe, ich verkündige euch große Freude…\" — Lukas 2:10" }
      ] }, text: "Beantworte die Fragen über die erste Weihnacht!" },
      { t: "d", who: "Engel", text: "Und über allem leuchtet der Stern weiter — ein Zeichen für alle, die ihn suchen." }
    ]
  },
  "an-glory": {
    id: "an-glory", title: "Ehre in der Höhe", icon: "✨", stars: 12,
    intro: "Lukas 2:13-14 — die Menge der himmlischen Heerscharen lobte Gott: ‚Ehre sei Gott in der Höhe!‘",
    steps: [
      { t: "d", who: "Engel", text: "Je mehr Engel dazukamen, desto heller wurde der Himmel. Selbst die Sterne schienen mitzusingen!" },
      { t: "game", game: "stars", scene: "night", cfg: { rounds: 6, time: 30 }, text: "Finde in jeder Runde den hell leuchtenden, pulsierenden Stern — der Himmel singt!" },
      { t: "d", who: "Engel", text: "\"Ehre sei Gott!\" Und Friede auf Erden. Das ist die Botschaft von Weihnachten." }
    ]
  },
  "an-news": {
    id: "an-news", title: "Verbreite das Wort", icon: "📰", stars: 12,
    intro: "Lukas 2:17-20 — und die Hirten… verkündigten das Wort, das zu ihnen von diesem Kind gesagt worden war.",
    steps: [
      { t: "d", who: "Engel", text: "Meine letzte Aufgabe an dieser Nacht: dafür sorgen, dass die gute Nachricht weitergetragen wird. Jeder, der sie hört, staunt und lobt Gott… und erzählt es weiter." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Was taten die Hirten, nachdem sie das Kind gesehen hatten?", options: ["Sie verkündeten das Wort und lobten Gott", "Sie behielten es für sich", "Sie verkauften Tickets"], answer: 0, note: "Lukas 2:17-18 — ‚…verkündigten das Wort, das zu ihnen von diesem Kinde gesagt worden war.‘", ref: "Lukas 2:17-18", verse: "\"…und verkündeten das Wort, das zu ihnen von diesem Kind gesagt worden war.\" — Lukas 2:17" },
        { q: "Wie reagierten alle, die von dem hörten, was die Hirten sagten?", options: ["Sie wunderten sich über das, was ihnen gesagt wurde", "Sie lachten es aus", "Sie schliefen ein"], answer: 0, note: "Lukas 2:18 — ‚…wunderten sich über das, was ihnen von den Hirten gesagt wurde.‘", ref: "Lukas 2:18", verse: "\"Und alle, die es hörten, wunderten sich über das, was ihnen von den Hirten gesagt wurde.\" — Lukas 2:18" },
        { q: "Was tat Maria mit all diesen Dingen?", options: ["Sie bewahrte alles in ihrem Herzen auf und erwog es", "Sie schrieb einen Blog", "Sie vergaß es sofort"], answer: 0, note: "Lukas 2:19 — ‚Maria aber behielt alle diese Worte und erwog sie in ihrem Herzen.‘", ref: "Lukas 2:19", verse: "\"Maria aber behielt alle diese Worte und bewegte sie in ihrem Herzen.\" — Lukas 2:19" }
      ] }, text: "Beantworte die Fragen über das Verbreiten der guten Nachricht!" },
      { t: "d", who: "Engel", text: "Die gute Nachricht ist unterwegs. Mein Nachtwerk ist getan — halleluja!" }
    ]
  },

  "kd-explore": {
    id: "kd-explore", title: "Erkunde Bethlehem", icon: "🗺️", stars: 10,
    intro: "Lukas 2:15-20 — die Hirten fanden Maria und Josef und das Kind in der Krippe… und erzählten, was ihnen über dieses Kind gesagt worden war.",
    steps: [
      { t: "d", who: "Du", text: "Ich bin ein Kind in Bethlehem, und heute Nacht redet jeder von etwas Erstaunlichem. Lasst uns die kleinen Gassen erkunden und sehen, was passiert!" },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 5, time: 25 }, text: "Tippe die leuchtenden Straßensteine in der richtigen Reihenfolge, um die Stadt zu erkunden!" },
      { t: "d", who: "Du", text: "Vorbei am Markt, vorbei am Brunnen… jeder flüstert über ein Licht in den Hügeln und eine Stimme in der Nacht!" }
    ]
  },
  "kd-help": {
    id: "kd-help", title: "Hilf einem Nachbarn", icon: "🤝", stars: 10, piece: "child",
    intro: "Lukas 10:25-37 — ‚Liebe deinen Nächsten wie dich selbst.‘ — die Geschichte vom barmherzigen Samariter.",
    steps: [
      { t: "d", who: "Du", text: "Alte Hanna trägt einen schweren Wasserkrug. In unserer Stadt helfen wir einander. Lasst mich ihr helfen, ihn zu tragen." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Was ist das allerwichtigste Gebot, laut Jesus?", options: ["Liebe den Herrn, deinen Gott, von ganzem Herzen… und deinen Nächsten wie dich selbst", "Sei immer der Erste", "Halte deine Schuhe sauber"], answer: 0, note: "Lukas 10:27 — ‚Du sollst den Herrn, deinen Gott, lieben von ganzem Herzen … und deinen Nächsten wie dich selbst.‘", ref: "Lukas 10:27", verse: "\"Du sollst den Herrn, deinen Gott, lieben von ganzem Herzen, von ganzer Seele … und deinen Nächsten wie dich selbst.\" — Lukas 10:27" },
        { q: "Wer war der ‚Nächste‘ in der Geschichte vom barmherzigen Samariter?", options: ["Der Samariter, der half, obwohl er ein Fremder war", "Der Priester, der vorbeiging", "Der Wirt, der zusah"], answer: 0, note: "Lukas 10:37 — ‚Geh hin und tu desgleichen.‘ — Nächstenliebe kennt keine Grenzen.", ref: "Lukas 10:37", verse: "\"Jesus aber sprach zu ihm: Geh hin und tu desgleichen!\" — Lukas 10:37" },
        { q: "Wie behandelte Jesus die Menschen in der Stadt, in der er aufwuchs?", options: ["Er ging in ihre Häuser, aß mit ihnen und half, wo er konnte", "Er schrie sie an", "Er ignorierte alle"], answer: 0, note: "Lukas 2:7, 10-12 — die Herberge war voll, doch die Menschen teilten, was sie hatten.", ref: "Lukas 2:7", verse: "\"…weil in der Herberge kein Platz für sie war.\" — Lukas 2:7" }
      ] }, text: "Beantworte die Fragen über Nächstenliebe!" },
      { t: "d", who: "Du", text: "\"Danke, Kind!\" sagte sie. Nettsein macht Bethlehem zu einem besseren Ort — besonders in so einer Nacht." }
    ]
  },
  "kd-follow": {
    id: "kd-follow", title: "Folge dem Stern", icon: "🌟", stars: 12,
    intro: "Matthäus 2:9-10 — der Stern ging vor ihnen her, bis er über dem Ort stand, wo das Kind war.",
    steps: [
      { t: "d", who: "Du", text: "Alle reden vom hellen Stern über dem Stall. Der ganze Himmel scheint voll Musik zu sein. Lasst uns ihm folgen!" },
      { t: "game", game: "stars", scene: "town", cfg: { rounds: 6, time: 30 }, text: "Finde in jeder Runde den leuchtenden, pulsierenden Stern, bevor das Lied verklingt!" },
      { t: "d", who: "Du", text: "Am Stall fanden wir ein Baby in einer Krippe, und Engel sangen darüber. Die schönste Weihnacht aller Zeiten!" }
    ]
  },
  "kd-tell": {
    id: "kd-tell", title: "Erzähle es jedem!", icon: "🗣️", stars: 12,
    intro: "Matthäus 28:19-20 — ‚…lehrt sie halten alles, was ich euch befohlen habe.‘ — Jesus sagte, wir sollen die gute Nachricht erzählen.",
    steps: [
      { t: "d", who: "Du", text: "Ich rannte nach Hause und erzählte meiner ganzen Familie über das Baby in der Krippe. Jetzt wissen es schon alle in Bethlehem. Jetzt wisst auch ihr es!" },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Was sollen wir laut Jesus mit der guten Nachricht tun?", options: ["Hingehen und allen davon erzählen und lehren", "Sie geheim halten", "Nur Erwachsenen erzählen"], answer: 0, note: "Matthäus 28:19 — ‚Darum geht hin und macht zu Jüngern alle Völker.‘", ref: "Matthäus 28:19", verse: "\"Darum geht hin und macht zu Jüngern alle Völker … und lehrt sie halten alles, was ich euch befohlen habe.\" — Matthäus 28:19-20" },
        { q: "Was ist laut Jesus die beste Nachricht überhaupt?", options: ["Ich bin mit euch alle Tage bis an der Welt Ende", "Ich bin später dran", "Bring mir Kekse"], answer: 0, note: "Matthäus 28:20 — Jesus verspricht, immer bei uns zu sein.", ref: "Matthäus 28:20", verse: "\"…siehe, ich bin bei euch alle Tage bis an der Welt Ende.\" — Matthäus 28:20" },
        { q: "Wen lud Jesus in seine Nähe ein?", options: ["Alle — auch die Kinder", "Nur Könige", "Nur Erwachsene"], answer: 0, note: "Jesus sagte: ‚Lasst die Kinder zu mir kommen‘ (Lukas 18:16).", ref: "Lukas 18:16", verse: "\"Lasst die Kinder zu mir kommen und wehret ihnen nicht; denn solchen gehört das Reich Gottes.\" — Lukas 18:16" }
      ] }, text: "Beantworte die Fragen über das Weitersagen der guten Nachricht!" },
      { t: "d", who: "Du", text: "Ich erzähle es jedem, den ich treffe. Diese Neuigkeit muss jeder hören! Frohe Weihnachten!" }
    ]
  },
  "kd-worship": {
    id: "kd-worship", title: "Komm und sieh", icon: "🙏", stars: 12,
    intro: "Lukas 2:15-16 — ‚Lasst uns nach Bethlehem gehen und die Sache sehen, die uns der Herr kundgetan hat.‘",
    steps: [
      { t: "d", who: "Du", text: "Die Hirten eilten durch die Straßen und riefen: ‚Kommt und seht!‘ Also gingen wir alle zusammen, um das Baby in der Krippe zu sehen." },
      { t: "game", game: "path", scene: "town", cfg: { tiles: 6, time: 30 }, text: "Tippe die leuchtenden Steine in der richtigen Reihenfolge, um mit allen anderen zum Stall zu rennen!" },
      { t: "d", who: "Du", text: "Dort war das Baby, genau wie es gesagt worden war. Ich kniff mir in den Arm, um sicherzugehen, dass ich nicht träumte. Kommt und seht — der Heiland ist geboren!" }
    ]
  }
};
