import { LOGICAL_W, LOGICAL_H, getContent, rankFor } from "./data.js";
import { loadSave, persist, resetSave } from "./save.js";
import { initAudio, sfx, setVoice, setMuted, setMusic } from "./audio.js";
import { makeT } from "./i18n.js";
import { startQuest } from "./quest.js";
import { startScene } from "./scene.js";
import { view, computeView } from "./view.js";
import { drawBackdrop as renderBackdrop } from "./backdrop.js";

if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}

const canvas = document.getElementById("game");
const ui = document.getElementById("ui");
const save = loadSave();

let scale = 1, offsetX = 0, offsetY = 0, dpr = 1;
let miniPointer = null;
let sceneDraw = null;
let titleRaf = null;

let content = getContent(save.lang || "en");
let t = makeT(save.lang || "en");

const START_CHARS = ["wiseman", "shepherd", "sheep"];

function charDone(id) {
  const c = content.characters.find((cc) => cc.id === id);
  return c && (save.completed[id] || []).length >= c.quests.length;
}
function isUnlocked(id) {
  if (START_CHARS.includes(id)) return true;
  const baseDone = START_CHARS.filter(charDone).length;
  if (id === "mary" || id === "joseph") return baseDone >= 2;
  return charDone("mary") && charDone("joseph");
}

function resize() {
  computeView(window.innerWidth, window.innerHeight);
  dpr = view.dpr;
  scale = view.scale;
  offsetX = view.offsetX;
  offsetY = view.offsetY;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  if (sceneDraw) sceneDraw();
  const rot = document.getElementById("rotate-overlay");
  if (rot) {
    rot.textContent = t("rotateDevice");
    rot.classList.toggle("show", window.innerHeight > window.innerWidth);
  }
}
window.addEventListener("resize", resize);
resize();

function toLogical(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left - offsetX) / scale,
    y: (e.clientY - rect.top - offsetY) / scale
  };
}

canvas.addEventListener("pointerdown", (e) => {
  initAudio();
  const p = toLogical(e);
  if (miniPointer) miniPointer(p.x, p.y);
});

function drawBackdrop(mode) {
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.translate(offsetX, offsetY);
  g.scale(scale, scale);
  if (mode === "night") drawNight(g, performance.now());
  else drawDay(g);
}

function drawNight(g, tm) { renderBackdrop(g, "night", tm); }

function drawDay(g) { renderBackdrop(g, "day", performance.now()); }
let titleActive = false;

function clearScreen() {
  if (titleRaf) { cancelAnimationFrame(titleRaf); titleRaf = null; }
  titleActive = false;
  miniPointer = null;
  sceneDraw = null;
  ui.innerHTML = "";
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (titleRaf) { cancelAnimationFrame(titleRaf); titleRaf = null; }
  } else if (titleActive && !titleRaf) {
    titleLoop();
  }
});

function titleLoop() {
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.save();
  g.translate(offsetX, offsetY);
  g.scale(scale, scale);
  drawNight(g, performance.now());
  g.restore();
  titleRaf = requestAnimationFrame(titleLoop);
}

function pieceEmoji(id) {
  const p = content.pieces.find((pp) => pp.id === id);
  return p ? p.emoji + " " + p.name : id;
}

function applySoundPref() {
  const on = save.sound !== false;
  setVoice(on);
  setMuted(!on);
  setMusic(save.music !== false);
  const b = document.getElementById("sound-toggle");
  if (b) b.textContent = on ? "🔊" : "🔇";
  if (b) b.title = t("soundToggle");
  setMusic(on && save.music !== false);
}

function makeSoundToggle() {
  const b = document.createElement("button");
  b.id = "sound-toggle";
  b.className = "sound-toggle";
  b.textContent = save.sound !== false ? "🔊" : "🔇";
  b.title = t("soundToggle");
  b.addEventListener("click", () => {
    save.sound = save.sound === false ? true : false;
    persist(save);
    applySoundPref();
    if (save.sound !== false) { initAudio(); sfx.chime(); }
  });
  document.body.appendChild(b);
}

function setLang(lang) {
  save.lang = lang;
  persist(save);
  content = getContent(lang);
  t = makeT(lang);
  applySoundPref();
  const b = document.getElementById("sound-toggle");
  if (b) b.title = t("soundToggle");
}

function showLangSelect() {
  clearScreen();
  titleActive = true;
  titleLoop();
  const s = document.createElement("div");
  s.className = "screen";
  s.innerHTML = `
    <h1 class="title-big" style="font-size:clamp(26px,5vw,44px)">⭐</h1>
    <p class="title-sub">${t("chooseLang")}</p>
    <div class="panel" style="display:flex;flex-direction:column;align-items:center;gap:10px">
      <button id="lang-en" style="font-size:clamp(40px,8vw,64px);padding:20px 34px">🇬🇧 English</button>
      <button id="lang-nl" style="font-size:clamp(40px,8vw,64px);padding:20px 34px">🇳🇱 Nederlands</button>
      <button id="lang-de" style="font-size:clamp(40px,8vw,64px);padding:20px 34px">🇩🇪 Deutsch</button>
    </div>
  `;
  ui.appendChild(s);
  s.querySelector("#lang-en").addEventListener("click", () => { initAudio(); sfx.success(); setLang("en"); showTitle(); });
  s.querySelector("#lang-nl").addEventListener("click", () => { initAudio(); sfx.success(); setLang("nl"); showTitle(); });
  s.querySelector("#lang-de").addEventListener("click", () => { initAudio(); sfx.success(); setLang("de"); showTitle(); });
}

function showTitle() {
  clearScreen();
  titleActive = true;
  titleLoop();
  const s = document.createElement("div");
  s.className = "screen";
  s.innerHTML = `
    <h1 class="title-big">${t("title")}</h1>
    <p class="title-sub">${t("subtitle")}</p>
    <div class="panel" style="display:flex;flex-direction:column;align-items:center;gap:10px;max-width:440px">
      <p class="hint" style="max-width:440px">${t("intro")}</p>
      <button id="btn-begin" style="font-size:clamp(18px,3vw,24px);padding:14px 34px">${t("begin")}</button>
      <button class="ghost" id="btn-lang">${save.lang === "nl" ? "🇳🇱 Nederlands" : save.lang === "de" ? "🇩🇪 Deutsch" : "🇬🇧 English"}</button>
    </div>
  `;
  ui.appendChild(s);
  s.querySelector("#btn-begin").addEventListener("click", () => {
    initAudio();
    sfx.success();
    showSelect();
  });
  s.querySelector("#btn-lang").addEventListener("click", () => { sfx.tap(); showLangSelect(); });
}

function showSelect() {
  clearScreen();
  drawBackdrop("night");
  const s = document.createElement("div");
  s.className = "screen";
  const title = document.createElement("h1");
  title.className = "title-big";
  title.style.fontSize = "clamp(20px,3.6vw,34px)";
  title.textContent = t("chooseChar");
  const row = document.createElement("div");
  row.className = "card-row";
  for (const c of content.characters) {
    const unlocked = isUnlocked(c.id);
    const done = (save.completed[c.id] || []).length;
    const card = document.createElement("div");
    card.className = "char-card" + (save.char === c.id ? " selected" : "") + (unlocked ? "" : " locked");
    card.innerHTML = unlocked ? `
      <div class="char-emoji">${c.emoji}</div>
      <div class="char-name">${c.name}</div>
      <div class="char-blurb">${c.blurb}</div>
      <div class="char-progress">${t("journeysDone", done, c.quests.length)}</div>
    ` : `
      <div class="char-emoji">${c.emoji}</div>
      <div class="char-name">${c.name}</div>
      <div class="char-locked-tag">🔒 ${t("lockedTag")}</div>
    `;
    if (unlocked) {
      card.addEventListener("click", () => {
        initAudio();
        sfx.chime();
        save.char = c.id;
        persist(save);
        showHub(c.id);
      });
    }
    row.appendChild(card);
  }
  const total = document.createElement("div");
  total.className = "stat-row";
  const rank = rankFor(content.ranks, save.stars);
  total.innerHTML = `<span>${t("totalStars", save.stars)}</span><span>${t("rank", rank.name)}</span><span>${t("pieces", save.pieces.length, content.pieces.length)}</span>`;
  s.appendChild(title);
  s.appendChild(row);
  s.appendChild(total);
  ui.appendChild(s);
}

function showHub(charId) {
  if (!isUnlocked(charId)) { showSelect(); return; }
  clearScreen();
  drawBackdrop("day");
  const char = content.characters.find((c) => c.id === charId);
  save.char = charId;
  persist(save);
  const done = save.completed[charId] || [];
  const rank = rankFor(content.ranks, save.stars);

  const s = document.createElement("div");
  s.className = "screen";
  s.innerHTML = `
    <div class="hub-layout">
      <div class="hub-side">
        <div class="panel hub-char">
          <div class="char-emoji" style="font-size:46px">${char.emoji}</div>
          <div>
            <div style="font-weight:bold;color:var(--gold-soft);font-size:18px">${char.name}</div>
            <div class="rank-badge">${rank.name}</div>
          </div>
        </div>
        <div class="panel">
          <div class="stat-row" style="flex-direction:column;gap:6px;font-size:15px;color:var(--gold-soft)">
            <span>${t("totalStars", save.stars)}</span>
            <span>${t("rank", rank.name)}</span>
            <span>${t("pieces", save.pieces.length, content.pieces.length)}</span>
            <span>${t("journeysDone", done.length, char.quests.length)}</span>
          </div>
          <div class="panel nav-row" style="flex-direction:column;align-items:stretch;gap:8px">
            <button class="secondary" id="btn-scene">${t("nativityScene")}</button>
            <button class="secondary" id="btn-change">${t("changeChar")}</button>
            <button class="ghost" id="btn-reset">${t("reset")}</button>
          </div>
        </div>
      </div>
      <div class="panel hub-main">
        <div style="font-weight:bold;color:var(--gold);font-size:18px">${t("journey", char.emoji, char.name)}</div>
        <div class="quest-grid" id="quest-grid"></div>
      </div>
    </div>
  `;
  const grid = s.querySelector("#quest-grid");
  char.quests.forEach((qid, i) => {
    const q = content.quests[qid];
    const isDone = done.includes(qid);
    const unlocked = i === 0 || done.includes(char.quests[i - 1]);
    const b = document.createElement("button");
    b.className = "quest-tile " + (isDone ? "done" : unlocked ? "next" : "locked");
    b.innerHTML = `<span class="q-icon">${q.icon}</span><span class="q-title">${q.title}</span><span class="q-meta">${isDone ? t("stars3") : (q.piece ? "🎁 " + pieceEmoji(q.piece) : "")}</span><span class="q-state">${isDone ? "✅" : unlocked ? "▶" : "🔒"}</span>`;
    if (unlocked) {
      b.addEventListener("click", () => {
        initAudio();
        sfx.tap();
        startQuest(ctxx(), charId, qid);
      });
    }
    grid.appendChild(b);
  });
  s.querySelector("#btn-scene").addEventListener("click", () => { initAudio(); sfx.tap(); startScene(ctxx()); });
  s.querySelector("#btn-change").addEventListener("click", () => { sfx.tap(); showSelect(); });
  const resetBtn = s.querySelector("#btn-reset");
  let holdTimer = null;
  const doReset = () => {
    const keepLang = save.lang;
    const keepSound = save.sound;
    const keepMusic = save.music;
    const fresh = resetSave();
    fresh.lang = keepLang;
    fresh.sound = keepSound;
    fresh.music = keepMusic;
    Object.assign(save, fresh);
    persist(save);
    sfx.tap();
    showHub(charId);
  };
  resetBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    resetBtn.textContent = t("holdToReset");
    holdTimer = setTimeout(doReset, 1500);
  });
  const cancelHold = () => {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    resetBtn.textContent = t("reset");
  };
  resetBtn.addEventListener("pointerup", cancelHold);
  resetBtn.addEventListener("pointerleave", cancelHold);
  ui.appendChild(s);
}

function ctxx() {
  return {
    ui,
    canvas,
    save,
    get content() { return content; },
    get t() { return t; },
    get lang() { return save.lang || "en"; },
    persist,
    drawBackdrop,
    goHub: showHub,
    pieceEmoji,
    isUnlocked,
    setMiniPointer(fn) { miniPointer = fn; },
    setSceneDraw(fn) { sceneDraw = fn; }
  };
}

window.addEventListener("pointerdown", initAudio, { once: true });

applySoundPref();
makeSoundToggle();
if (!save.lang) showLangSelect();
else showTitle();
