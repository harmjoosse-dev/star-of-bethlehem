import { CONTENT, MINI_GAME_NAMES, SCENES } from "../js/data.js";
import { readFileSync } from "node:fs";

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

// Cross-language parity against en: stars, piece, step structure, quiz answers, choice stars
for (const lang of langs) {
  if (lang === "en") continue;
  for (const [qid, qEn] of Object.entries(CONTENT.en.quests)) {
    const q = CONTENT[lang].quests[qid];
    if (!q) continue;
    if (q.stars !== qEn.stars) err(`${lang}: quest ${qid} stars ${q.stars} != en ${qEn.stars}`);
    if ((q.piece || "") !== (qEn.piece || "")) err(`${lang}: quest ${qid} piece differs from en (${q.piece || "-"} vs ${qEn.piece || "-"})`);
    if (q.steps.length !== qEn.steps.length) err(`${lang}: quest ${qid} has ${q.steps.length} steps, en has ${qEn.steps.length}`);
    qEn.steps.forEach((sEn, i) => {
      const s = q.steps[i];
      if (!s || s.t !== sEn.t) return;
      if (s.t === "game" && sEn.game === "quiz" && s.game === "quiz") {
        const a = sEn.cfg.questions || [];
        const b = s.cfg.questions || [];
        if (a.length !== b.length) err(`${lang}: quest ${qid} step ${i} quiz has ${b.length} questions, en has ${a.length}`);
        a.forEach((qq, j) => {
          if (b[j] && qq.answer !== b[j].answer) err(`${lang}: quest ${qid} step ${i} q${j} answer ${b[j].answer} != en ${qq.answer}`);
        });
      }
      if (s.t === "choice" && sEn.t === "choice") {
        sEn.options.forEach((o, j) => {
          const o2 = (s.options || [])[j];
          if (o2 && (o.stars || 0) !== (o2.stars || 0)) err(`${lang}: quest ${qid} step ${i} option ${j} stars ${o2.stars || 0} != en ${o.stars || 0}`);
        });
      }
    });
  }
}

// Answer clustering: correct answers should not pile up on one option index
{
  const counts = [0, 0, 0];
  let total = 0;
  for (const q of Object.values(CONTENT.en.quests)) {
    for (const s of q.steps) {
      if (s.t === "game" && s.game === "quiz") {
        for (const qq of s.cfg.questions) { counts[qq.answer]++; total++; }
      }
    }
  }
  if (total > 0) {
    const maxShare = Math.max(...counts) / total;
    if (maxShare > 0.7) err(`quiz answers clustered on one index: ${counts.join("/")} of ${total} (${(maxShare * 100).toFixed(0)}%)`);
    else console.log(`Quiz answer distribution: ${counts.join("/")} of ${total}`);
  }
}

// One version source: sw.js cache version must match package.json major
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const swSrc = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const swMatch = swSrc.match(/bethlehem-v(\d+)/);
if (!swMatch || Number(swMatch[1]) !== Number(String(pkg.version).split(".")[0])) {
  err(`version mismatch: package.json ${pkg.version} vs sw.js bethlehem-v${swMatch ? swMatch[1] : "?"}`);
}

const totalStars = Object.values(CONTENT.en.quests).reduce((a, q) => a + q.stars, 0);
console.log(`Languages: ${langs.join(", ")}, Characters: ${CONTENT.en.characters.length}, Quests: ${refIds.size}, Pieces: ${CONTENT.en.pieces.length}, Base stars available: ${totalStars}`);
if (errors === 0) console.log("All data checks passed.");
else { console.error(`${errors} problem(s) found.`); process.exit(1); }
