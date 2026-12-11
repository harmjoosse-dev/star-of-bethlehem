export const QUESTS_DE_A = {
  "wm-star": {
    id: "wm-star", title: "Ein neuer Stern", icon: "🌟", stars: 10, piece: "star",
    intro: "Matthäus 2:1-2 — Magi aus dem Osten kamen nach Jerusalem und fragten: ‚Wo ist der neugeborene König der Juden? Wir haben seinen Stern gesehen…‘",
    steps: [
      { t: "d", who: "Melchior", text: "Am Osthimmel studiere ich jede Nacht die Sterne. Heute Nacht… ein neuer Stern! Ich habe so etwas noch nie gesehen — er leuchtet und pulsiert!" },
      { t: "game", game: "stars", scene: "desert", cfg: { rounds: 6, time: 25 }, text: "Finde den neuen Stern — er leuchtet und pulsiert! 6 Runden, eine Stoppuhr!" },
      { t: "d", who: "Melchior", text: "Der Weise hat geschrieben, dass bei diesem Stern ein großer König im Land Juda geboren wird. Ich muss hin und es sehen!" }
    ]
  },
  "wm-desert": {
    id: "wm-desert", title: "Durch die Wüste", icon: "🏜️", stars: 10,
    intro: "Der Weg vom Osten führt durch Wüsten und Berge — reise mit den Sternen bei Nacht und ruhe bei Tag.",
    steps: [
      { t: "d", who: "Melchior", text: "Unsere Kamele tragen Wasservorräte und Vorräte. Tagsüber folgen wir der Sonne; nachts folgen wir den Sternen. Die Wüste ist wunderschön, aber tückisch." },
      { t: "game", game: "path", scene: "desert", cfg: { tiles: 6, time: 30 }, text: "Tippe die leuchtenden Steine in der richtigen Reihenfolge, um den Wüstenpfad zu finden!" },
      { t: "d", who: "Melchior", text: "Schau — eine Stadt! Jerusalem, die Stadt von König Herodes. Lasst uns fragen, wo der neugeborene König ist." }
    ]
  },
  "wm-herod": {
    id: "wm-herod", title: "König Herodes", icon: "🤴", stars: 12,
    intro: "Matthäus 2:3-8 — als König Herodes vom neuen König hörte, erschrak er und ganz Jerusalem mit ihm.",
    steps: [
      { t: "d", who: "Melchior", text: "König Herodes empfängt uns in seinem Palast. Er ist freundlich — aber seine Augen sind besorgt. Er will wissen, wo der neue König ist." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Warum erschrak König Herodes, als die Weisen ankamen?", options: ["Er fürchtete einen neuen König", "Er hatte seine Krone verloren", "Sein Kamel war weggelaufen"], answer: 0, note: "Matthäus 2:3 — ‚Als König Herodes das hörte, erschrak er.‘", ref: "Matthäus 2:3", verse: "\"Als König Herodes das hörte, erschrak er, und ganz Jerusalem mit ihm.\" — Matthäus 2:3" },
        { q: "An wen verwies Herodes die Weisen, um den Messias zu finden?", options: ["An die Hohenpriester und Schriftgelehrten", "An seine Soldaten", "An die Stadttore"], answer: 0, note: "Matthäus 2:4 — er rief die Hohenpriester und Schriftgelehrten und fragte sie, wo der Messias geboren werden solle.", ref: "Matthäus 2:4", verse: "\"…er rief alle Hohenpriester und Schriftgelehrten des Volkes zusammen und erkundigte sich bei ihnen, wo der Messias geboren werden solle.\" — Matthäus 2:4" },
        { q: "Was sagte Herodes zu den Weisen, als sie gingen?", options: ["Meldet mir, wo das Kind ist, damit auch ich hingehe und es anbete", "Geht heim sofort", "Bleibt für das Abendessen"], answer: 0, note: "Matthäus 2:8 — ‚Sucht sorgfältig nach dem Kind… damit auch ich hingehe und ihm huldige.‘", ref: "Matthäus 2:8", verse: "\"…sucht sorgfältig nach dem Kind und meldet mir, sobald ihr es gefunden habt, damit auch ich hingehe und ihm huldige.\" — Matthäus 2:8" }
      ] }, text: "Beantworte die Fragen über König Herodes!" },
      { t: "d", who: "Melchior", text: "Wir danken dem König politisch. Aber wir werden das Kind in Bethlehem anbeten — dem Ort, den die Schrift nennt." }
    ]
  },
  "wm-scholars": {
    id: "wm-scholars", title: "Die Schriftgelehrten", icon: "📜", stars: 12,
    intro: "Matthäus 2:5-6 — in Bethlehem in Judäa, denn so steht durch den Propheten geschrieben.",
    steps: [
      { t: "d", who: "Melchior", text: "Die Schriftgelehrten rollen die Schriftrollen auf. Sie lesen den Propheten Micha allout, Wort für Wort." },
      { t: "game", game: "quiz", scene: "town", cfg: { questions: [
        { q: "Welcher Prophet sagte voraus, dass ein Herrscher aus Bethlehem kommen würde?", options: ["Jesaja", "Micha", "Jona"], answer: 1, note: "Micha 5:2 — ‚Aus dir soll mir der hervorgehen, der über Israel Herr sein wird.‘", ref: "Micha 5:2", verse: "\"Aber du, Bethlehem Efrata, … aus dir soll mir der hervorgehen, der über Israel Herr sein wird.\" — Micha 5:2" },
        { q: "Was sagten die Schriftgelehrten über Bethlehem?", options: ["Es ist klein unter den Städten von Juda", "Es ist die größte Stadt", "Es liegt am Meer"], answer: 0, note: "Micha 5:2 — ‚klein unter den Geschlechtern Judas‘, doch auserwählt.", ref: "Micha 5:2", verse: "\"…doch unter den Geschlechtern Judas ist es das Geringste. Aus dir soll mir … der hervorgehen…\" — Micha 5:2" },
        { q: "Wo sollten die Weisen das Kind finden?", options: ["In Bethlehem in Judäa", "In einem Palast in Rom", "In einem Tempel in Ägypten"], answer: 0, note: "Matthäus 2:5-6 — ‚In Bethlehem in Judäa, denn so steht geschrieben durch den Propheten.‘", ref: "Matthäus 2:5-6", verse: "\"In Bethlehem in Judäa; denn so steht geschrieben durch den Propheten.\" — Matthäus 2:6" }
      ] }, text: "Beantworte die Fragen der Schriftgelehrten!" },
      { t: "d", who: "Melchior", text: "Bethlehem! Unsere Stadt wartet auf uns. Weiter — mit Eile!" }
    ]
  },
  "wm-stable": {
    id: "wm-stable", title: "Der Stall", icon: "⭐", stars: 12, piece: "stable",
    intro: "Matthäus 2:9-10 — der Stern ging vor ihnen her, bis er über dem Ort stand, wo das Kind war, und er blieb stehen.",
    steps: [
      { t: "d", who: "Melchior", text: "Wir verlassen Jerusalem und schauen in den Himmel. Der Stern bewegt sich vor uns her… und dann bleibt er STOPP, direkt über einem kleinen Stall!" },
      { t: "game", game: "stars", scene: "stable", cfg: { rounds: 6, time: 30 }, text: "Finde den Stern, der über dem Stall stehen geblieben ist — er leuchtet und pulsiert!" },
      { t: "d", who: "Melchior", text: "Dort ist der Stern über der Stalltür stehen geblieben. Dies ist der Ort, von dem die Propheten sprachen!" }
    ]
  },
  "wm-gifts": {
    id: "wm-gifts", title: "Die Geschenke", icon: "🎁", stars: 15, piece: "wiseman",
    intro: "Matthäus 2:11 — und sie gingen in das Haus, sahen das Kind mit Maria, seiner Mutter, und fielen nieder und beteten es an.",
    steps: [
      { t: "d", who: "Melchior", text: "Im Stall finden wir Maria, Josef und ein Baby in einer Krippe. Wir knien nieder und öffnen unsere Schätze." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "Welche drei Geschenke brachten die Weisen?", options: ["Gold, Weihrauch und Myrrhe", "Brot, Käse und Wein", "Spielzeug und Süßigkeiten"], answer: 0, note: "Matthäus 2:11 — Gold für einen König, Weihrauch für Gott, Myrrhe für die königliche Salbung.", ref: "Matthäus 2:11", verse: "\"Sie … brachten ihm Geschenke dar: Gold, Weihrauch und Myrrhe.\" — Matthäus 2:11" },
        { q: "Warum war Gold ein passendes Geschenk?", options: ["Es ist ein Geschenk für einen König", "Es ist sehr schmackhaft", "Es leuchtet im Dunkeln"], answer: 0, note: "Gold gab man Königen — das Kind ist der König der Könige.", ref: "Matthäus 2:11", verse: "\"…Gold, Weihrauch und Myrrhe.\" — Matthäus 2:11" },
        { q: "Was taten die Weisen, als sie das Kind sahen?", options: ["Sie fielen nieder und beteten es an", "Sie gingen shoppen", "Sie nahmen ein Nickerchen"], answer: 0, note: "Matthäus 2:11 — ‚sie fielen nieder und beteten ihn an.‘", ref: "Matthäus 2:11", verse: "\"…fielen nieder und beteten ihn an.\" — Matthäus 2:11" }
      ] }, text: "Beantworte die Fragen über die Geschenke!" },
      { t: "d", who: "Melchior", text: "Wir verlassen unsere Geschenke und gehen heim — auf einem anderen Weg, in einer Warnung im Traum gewarnt. Was für eine Nacht!" }
    ]
  },

  "sh-angel": {
    id: "sh-angel", title: "Die Botschaft des Engels", icon: "😇", stars: 10, piece: "shepherd",
    intro: "Lukas 2:8-14 — in derselben Gegend hielten sich Hirten auf… und des Herrn Engel trat zu ihnen.",
    steps: [
      { t: "d", who: "Hirte", text: "Wir halten nachts Wache bei unserer Herde — plötzlich steht ein Engel vor uns! Der ganze Hügel leuchtet von himmlischem Licht und ein Engel steht vor uns!" },
      { t: "d", who: "Engel", text: "\"Fürchtet euch nicht! Ich verkündige euch große Freude, die allem Volk widerfahren wird: Heute ist in der Stadt Davids ein Retter geboren!\"" },
      { t: "d", who: "Hirte", text: "Und der Engel sagte: ‚Ihr werdet ein Baby in Windeln gewickelt finden, in einer Krippe liegend.‘ Dann sang der ganze Himmel mit uns!" },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "Der Himmel ist voller Sterne — finde in jeder Runde den leuchtenden, pulsierenden Stern!" }
    ]
  },
  "sh-lantern": {
    id: "sh-lantern", title: "Licht den Weg", icon: "🏮", stars: 10,
    intro: "Lukas 2:15 — ‚Lasst uns nach Bethlehem gehen und sehen, was da geschehen ist.‘",
    steps: [
      { t: "d", who: "Hirte", text: "\"Lasst uns geradewegs nach Bethlehem gehen,\" sage ich zu den anderen. Der Weg ist dunkel, also zünden wir unsere Laternen an und folgen dem Pfad." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Tippe die Laternensteine in der richtigen Reihenfolge, um den Weg nach Bethlehem zu erleuchten!" },
      { t: "d", who: "Hirte", text: "Dort ist es — ein kleiner Stall mit einem warmen Licht drin. Lasst uns schnell gehen!" }
    ]
  },
  "sh-flock": {
    id: "sh-flock", title: "Sammle die Herde", icon: "🐑", stars: 12,
    intro: "Lukas 2:8, 17-20 — die Hirten eilten hin und fanden Maria und Josef und das Kind in der Krippe.",
    steps: [
      { t: "d", who: "Hirte", text: "Nach dem Engel sind wir alle aufgesprungen — sogar eines unserer Schafe war noch draußen. Wir rufen es bei Nacht zusammen." },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 6, time: 25 }, text: "Die Schafe wandern herum! Tippe jedes einzelne, um die Herde zusammenzubringen." },
      { t: "d", who: "Hirte", text: "Alle gezählt — eins, zwei, drei… alle sicher. Jetzt können wir in Ruhe schlafen." }
    ]
  },
  "sh-sky": {
    id: "sh-sky", title: "Ein Himmel voller Engel", icon: "🌠", stars: 12,
    intro: "Lukas 2:13 — plötzlich war bei dem Engel die Menge der himmlischen Heerscharen, die Gott lobten.",
    steps: [
      { t: "d", who: "Hirte", text: "Ein Engel wurde zu vielen! Der ganze Hügel leuchtete von himmlischem Licht und Gesang." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 6, time: 30 }, text: "Finde in jeder Runde den hell leuchtenden, pulsierenden Stern — das himmlische Heer singt!" },
      { t: "d", who: "Hirte", text: "\"Ehre sei Gott in der Höhe!\" Wir konnten nicht aufhören zu singen den ganzen Weg nach Bethlehem." }
    ]
  },
  "sh-joy": {
    id: "sh-joy", title: "Gute Nachricht von großer Freude", icon: "🎶", stars: 12,
    intro: "Lukas 2:10-11 — ‚Heute ist in der Stadt Davids ein Retter geboren, der ist Christus, der Herr.‘",
    steps: [
      { t: "d", who: "Hirte", text: "Diese Nacht lernten wir, was wirkliche gute Nachricht wirklich ist. Lasst uns die Details der Engelsbotschaft aufsammeln." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "Welche frohe Botschaft brachte der Engel?", options: ["Heute ist ein Retter geboren — Christus der Herr", "Ein Wetterbericht", "Eine Einkaufsliste"], answer: 0, note: "Lukas 2:10 — ‚gute Nachricht von großer Freude, die allem Volk widerfahren wird.‘", ref: "Lukas 2:10", verse: "\"…heute ist euch in der Stadt Davids ein Retter geboren, der ist Christus, der Herr.\" — Lukas 2:11" },
        { q: "Welches Zeichen gab der Engel den Hirten?", options: ["Ein Baby in Windeln, in einer Krippe liegend", "Eine goldene Krone", "Ein Karte nach Rom"], answer: 0, note: "Lukas 2:12 — ‚das werdet ihr zum Zeichen haben: ihr werdet ein Kind finden, in Windeln gewickelt und in einer Krippe liegend.‘", ref: "Lukas 2:12", verse: "\"Und das soll euch zum Zeichen sein: Ihr werdet ein Kind finden, in Windeln gewickelt und in einer Krippe liegen.\" — Lukas 2:12" },
        { q: "Wo wurde der Heiland geboren?", options: ["In der Stadt Davids", "In Rom", "Auf einem Schiff"], answer: 0, note: "Lukas 2:11 — ‚heute ist in der Stadt Davids ein Retter geboren.‘", ref: "Lukas 2:11", verse: "\"Heute ist in der Stadt Davids ein Retter geboren.\" — Lukas 2:11" }
      ] }, text: "Beantworte die Fragen über die Engelsbotschaft!" },
      { t: "d", who: "Hirte", text: "Große Freude wirklich. Komm, lass uns dieses Baby in Bethlehem gehen sehen!" }
    ]
  },

  "lp-lost": {
    id: "lp-lost", title: "Das verlorene Lamm", icon: "🐑", stars: 10,
    intro: "Lukas 15:4 — ‚Welcher Mensch unter euch… verlässt die neunundneunzig, um das eine Verlorene zu suchen?‘",
    steps: [
      { t: "d", who: "Kleines Schaf", text: "Bääh! Ich bin abgewandert, um Gras an der anderen Seite des Hügels zu knabbern… und jetzt kann ich den Weg zurück nicht finden. Es ist so dunkel!" },
      { t: "d", who: "Hirte", text: "Klein! Komm her, mein Lamm. Folge meiner Laterne, Schritt für Schritt — nicht zu schnell." },
      { t: "game", game: "path", scene: "hills", cfg: { tiles: 5, time: 25 }, text: "Folge den leuchtenden Hufabdrücken zurück zur Herde!" },
      { t: "d", who: "Kleines Schaf", text: "Bääh-bääh! Ich bin wieder daheim! Versprochen, ich bleibe ab jetzt bei der Herde." }
    ]
  },
  "lp-gather": {
    id: "lp-gather", title: "Sammle die Herde", icon: "🐑", stars: 10, piece: "sheep",
    intro: "Johannes 10:11-15 — der gute Hirte gibt sein Leben für die Schafe und kennt jedes Schaf bei Namen.",
    steps: [
      { t: "d", who: "Kleines Schaf", text: "Oh nein — ein Geräusch in den Büschen! Alle anderen Schafe sind davongerannt. Wir müssen uns alle wiederfinden!" },
      { t: "game", game: "sheep", scene: "hills", cfg: { count: 7, time: 30 }, text: "Tippe jedes Schaf, um die Herde wieder zusammenzubringen!" },
      { t: "d", who: "Kleines Schaf", text: "Wir sind wieder alle zusammen. Die beste Herde in ganz Bethlehem! Bääh!" }
    ]
  },
  "lp-cozy": {
    id: "lp-cozy", title: "Ein kuscheliger Platz", icon: "🥰", stars: 10,
    intro: "Lukas 2:6-7 — Maria wickelte ihn in Windeln und legte ihn in eine Krippe, weil in der Herberge kein Platz für sie war.",
    steps: [
      { t: "d", who: "Kleines Schaf", text: "Heute Nacht ist etwas Besonderes. Selbst wir Schafe spüren, dass etwas Heiliges in der Luft liegt." },
      { t: "game", game: "quiz", scene: "stable", cfg: { questions: [
        { q: "Wo wurde Jesus geboren?", options: ["In einer Krippe in Bethlehem", "In einem Palast in Rom", "In einem römischen Gasthaus"], answer: 0, note: "Lukas 2:6-7 — es gab keinen Platz in der Herberge, also legte sie ihn in eine Krippe.", ref: "Lukas 2:6-7", verse: "\"…weil in der Herberge kein Platz für sie war.\" — Lukas 2:6-7" },
        { q: "Womit wurde Jesus gewickelt, nachdem er geboren war?", options: ["In weiche Windeln", "In einen Seidenumhang", "In ein Wolfsfell"], answer: 0, note: "Ein Krippenbett aus Stroh — bescheiden, warm und liebevoll.", ref: "Lukas 2:7, 12", verse: "\"…wickelte ihn in Windeln und legte ihn in eine Krippe.\" — Lukas 2:7" },
        { q: "Wer kam in der Nacht in den Stall?", options: ["Hirten und weise Männer aus dem Osten", "Römische Soldaten", "Süßwarenhändler"], answer: 0, note: "Lukas 2:15 / Matthäus 2:1-12 — Hirten eilten hin, später kamen die Weisen.", ref: "Lukas 2:15 / Matthäus 2:1", verse: "\"Lasst uns nach Bethlehem gehen und die Sache sehen.\" — Lukas 2:15" }
      ] }, text: "Beantworte die Fragen über die erste Weihnachtsnacht!" },
      { t: "d", who: "Kleines Schaf", text: "Schlaf gut, kleiner König. Träum von Sternen heute Nacht." }
    ]
  },
  "lp-voice": {
    id: "lp-voice", title: "Die Stimme des Hirten", icon: "📣", stars: 12,
    intro: "Johannes 10:3-5 — er ruft seine eigenen Schafe bei Namen, und sie hören seine Stimme… und sie folgen ihm.",
    steps: [
      { t: "d", who: "Kleines Schaf", text: "Manchmal wird die Herde nervös. Aber wenn unser Hirte ruft, kennen wir seine Stimme — und wir folgen ihm, wohin er auch geht." },
      { t: "game", game: "quiz", scene: "hills", cfg: { questions: [
        { q: "Wen folgen die Schafe?", options: ["Der Stimme ihres eigenen Hirten", "Jeder fremden Stimme", "Einem lauten Kraai"], answer: 0, note: "Johannes 10:5 — ‚den Fremden folgen sie nicht, sondern fliehen vor ihm, weil sie seine Stimme nicht kennen.‘", ref: "Johannes 10:5", verse: "\"…den Fremden aber folgen sie nicht, sondern fliehen vor ihm; denn sie kennen seine Stimme nicht.\" — Johannes 10:5" },
        { q: "Was tut der gute Hirte für seine Schafe?", options: ["Er gibt sein Leben für sie", "Er verkauft sie", "Er vergisst ihren Namen"], answer: 0, note: "Johannes 10:11 — ‚Der gute Hirte lässt sein Leben für die Schafe.‘", ref: "Johannes 10:11", verse: "\"Der gute Hirte lässt sein Leben für die Schafe.\" — Johannes 10:11" },
        { q: "Was sagte Jesus über sich und seine Schafe?", options: ["Meine Schafe hören meine Stimme, und ich kenne sie", "Schaf sind dumm", "Ich vergesse die Namen meiner Schafe"], answer: 0, note: "Johannes 10:27 — ‚Meine Schafe hören meine Stimme, und ich kenne sie, und sie folgen mir.‘", ref: "Johannes 10:27", verse: "\"Meine Schafe hören meine Stimme, und ich kenne sie, und sie folgen mir.\" — Johannes 10:27" }
      ] }, text: "Beantworte die Fragen über die Stimme des Hirten!" },
      { t: "d", who: "Kleines Schaf", text: "Bääh! Da ruft er schon wieder — wir folgen ihm alle. Immer." }
    ]
  },
  "lp-star": {
    id: "lp-star", title: "Traum von Sternen", icon: "💫", stars: 12,
    intro: "Lukas 15:6 — ‚Freut euch mit mir; denn ich habe mein Schaf gefunden, das verloren war!‘",
    steps: [
      { t: "d", who: "Kleines Schaf", text: "Heute Nacht hängt der Himmel voller Sterne über den Hügeln. Ich mache einen Wunsch auf den hellsten von ihnen." },
      { t: "game", game: "stars", scene: "hills", cfg: { rounds: 5, time: 25 }, text: "Finde in jeder Runde den leuchtenden, pulsierenden Stern, bevor die Zeit abläuft!" },
      { t: "d", who: "Kleines Schaf", text: "Wunsch erfüllt! Bääh… gute Nacht, Bethlehem." }
    ]
  }
};
