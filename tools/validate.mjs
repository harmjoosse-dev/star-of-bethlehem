import { CONTENT, MINI_GAME_NAMES, SCENES } from "../js/data.js";

let errors = 0;
const err = (msg) => { errors++; console.error("ERROR:", msg); };

const langs = Object.keys(CONTENT);
if (!langs.includes("en") || !langs.includes("nl") || !langs.includes("de")) err("missing en, nl or de content");

const refIds = new Set(Object.keys(CONTENT.en.quests));
for (const lang of langs) {
  const C = CONTENT[lang];
  const pieceIds = new Set(C.pieces.map((p) => p.id));
  const questIds = new Set(Object.keys(C.quests));

  if (new Set(C.characters.map((c) => c.id)).size !== C.characters.length) err(`${lang}: duplicate character ids`);
  for (const pid of refIds) if (!questIds.has(pid)) err(`${lang}: missing quest ${pid}`);
  if (questIds.size !== refIds.size) err(`${lang}: quest id set differs from en`);

  for (const c of C.characters) {
    if (!c.name || !c.emoji || !c.blurb) err(`${lang}: character ${c.id} missing fields`);
    for (const qid of c.quests) if (!questIds.has(qid)) err(`${lang}: character ${c.id} references missing quest ${qid}`);
  }

  for (const [qid, q] of Object.entries(C.quests)) {
    if (!q.title || !q.icon || !Array.isArray(q.steps) || q.steps.length === 0) err(`${lang}: quest ${qid} malformed`);
    if (q.piece && !pieceIds.has(q.piece)) err(`${lang}: quest ${qid} references missing piece ${q.piece}`);
    q.steps.forEach((s, i) => {
      if (s.t === "d" && (!s.who || !s.text)) err(`${lang}: quest ${qid} step ${i} bad dialogue`);
      if (s.t === "choice") {
        if (!s.text || !Array.isArray(s.options) || s.options.length < 2) err(`${lang}: quest ${qid} step ${i} bad choice`);
        s.options.forEach((o) => { if (!o.label || !o.reply) err(`${lang}: quest ${qid} step ${i} bad option`); });
      }
      if (s.t === "game") {
        if (!MINI_GAME_NAMES.includes(s.game)) err(`${lang}: quest ${qid} step ${i} unknown game ${s.game}`);
        if (!s.cfg) err(`${lang}: quest ${qid} step ${i} missing cfg`);
        if (s.scene && !SCENES.includes(s.scene)) err(`${lang}: quest ${qid} step ${i} unknown scene ${s.scene}`);
        if (s.game === "quiz") {
          if (!Array.isArray(s.cfg.questions) || s.cfg.questions.length === 0) err(`${lang}: quest ${qid} step ${i} quiz has no questions`);
          for (const qq of s.cfg.questions) {
            if (!qq.q || !Array.isArray(qq.options) || qq.options.length !== 3 || qq.answer < 0 || qq.answer > 2) err(`${lang}: quest ${qid} step ${i} bad quiz question`);
            if (!qq.note || !qq.ref || !qq.verse) err(`${lang}: quest ${qid} step ${i} quiz question missing note/ref/verse`);
          }
        }
      }
    });
  }

  for (let i = 1; i < C.ranks.length; i++) if (C.ranks[i].stars <= C.ranks[i - 1].stars) err(`${lang}: ranks not ascending`);
}

const totalStars = Object.values(CONTENT.en.quests).reduce((a, q) => a + q.stars, 0);
console.log(`Languages: ${langs.join(", ")}, Characters: ${CONTENT.en.characters.length}, Quests: ${refIds.size}, Pieces: ${CONTENT.en.pieces.length}, Base stars available: ${totalStars}`);
if (errors === 0) console.log("All data checks passed.");
else { console.error(`${errors} problem(s) found.`); process.exit(1); }
