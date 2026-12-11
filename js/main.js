import { LOGICAL_W, LOGICAL_H, getContent, rankFor } from "./data.js";
import { loadSave, persist, resetSave } from "./save.js";
import { initAudio, sfx, setVoice, setMuted, setMusic } from "./audio.js";
import { makeT } from "./i18n.js";
import { startQuest } from "./quest.js";
import { startScene } from "./scene.js";
import { view, computeView } from "./view.js";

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

function drawNight(g, tm) {
  const grad = g.createLinearGradient(0, 0, 0, LOGICAL_H);
  grad.addColorStop(0, "#050a1e");
  grad.addColorStop(0.45, "#0a1440");
  grad.addColorStop(0.75, "#1b2350");
  grad.addColorStop(1, "#33305e");
  g.fillStyle = grad;
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  const moonX = LOGICAL_W * 0.82, moonY = 96;
  const mg = g.createRadialGradient(moonX, moonY, 8, moonX, moonY, 90);
  mg.addColorStop(0, "rgba(255, 246, 214, 0.9)");
  mg.addColorStop(0.25, "rgba(255, 240, 200, 0.35)");
  mg.addColorStop(1, "rgba(255, 240, 200, 0)");
  g.fillStyle = mg;
  g.fillRect(moonX - 95, moonY - 95, 190, 190);
  g.fillStyle = "#fff6d8";
  g.beginPath(); g.arc(moonX, moonY, 26, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(210, 190, 150, 0.5)";
  g.beginPath(); g.arc(moonX - 8, moonY - 5, 6, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(moonX + 9, moonY + 8, 4, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 110; i++) {
    const x = (i * 167.3) % LOGICAL_W;
    const y = (i * 97.7) % (LOGICAL_H * 0.72);
    g.globalAlpha = 0.2 + 0.7 * Math.abs(Math.sin(tm / 600 + i));
    g.fillStyle = "#fff8d8";
    const s = i % 7 === 0 ? 2.6 : 1.6;
    g.fillRect(x, y, s, s);
  }
  g.globalAlpha = 1;
  const tw = 0.6 + 0.4 * Math.sin(tm / 300);
  g.save();
  g.translate(LOGICAL_W * 0.78, 110);
  g.shadowColor = "#ffdf80";
  g.shadowBlur = 30 + 22 * tw;
  g.fillStyle = `rgba(255, 226, 120, ${0.75 + 0.25 * tw})`;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 34 : 15;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.closePath();
  g.fill();
  g.restore();
  g.fillStyle = "#141a3d";
  g.beginPath();
  g.moveTo(0, LOGICAL_H);
  g.lineTo(0, LOGICAL_H - 100);
  g.quadraticCurveTo(LOGICAL_W * 0.3, LOGICAL_H - 210, LOGICAL_W * 0.6, LOGICAL_H - 120);
  g.quadraticCurveTo(LOGICAL_W * 0.85, LOGICAL_H - 60, LOGICAL_W, LOGICAL_H - 140);
  g.lineTo(LOGICAL_W, LOGICAL_H);
  g.fill();
  g.fillStyle = "#241d3f";
  g.fillRect(LOGICAL_W * 0.12, LOGICAL_H - 210, 130, 100);
  g.beginPath();
  g.moveTo(LOGICAL_W * 0.12 - 10, LOGICAL_H - 210);
  g.lineTo(LOGICAL_W * 0.12 + 55, LOGICAL_H - 265);
  g.lineTo(LOGICAL_W * 0.12 + 120, LOGICAL_H - 210);
  g.fill();
  g.fillStyle = "#ffd97a";
  g.fillRect(LOGICAL_W * 0.12 + 48, LOGICAL_H - 180, 24, 30);
  g.fillStyle = "#0b1030";
  g.fillRect(LOGICAL_W * 0.7, LOGICAL_H - 190, 150, 80);
  g.beginPath();
  g.moveTo(LOGICAL_W * 0.7 - 12, LOGICAL_H - 190);
  g.lineTo(LOGICAL_W * 0.7 + 75, LOGICAL_H - 232);
  g.lineTo(LOGICAL_W * 0.7 + 162, LOGICAL_H - 190);
  g.fill();
  g.fillStyle = "#ffd97a";
  g.fillRect(LOGICAL_W * 0.7 + 58, LOGICAL_H - 165, 22, 26);
  g.fillStyle = "#ffdf80";
  g.fillRect(LOGICAL_W * 0.12 + 48, LOGICAL_H - 180, 24, 30);
}

function drawDay(g) {
  const grad = g.createLinearGradient(0, 0, 0, LOGICAL_H);
  grad.addColorStop(0, "#7ec8f2");
  grad.addColorStop(0.55, "#cfe9f8");
  grad.addColorStop(1, "#e8d9b0");
  g.fillStyle = grad;
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  const sunX = LOGICAL_W * 0.16, sunY = 90;
  const sg = g.createRadialGradient(sunX, sunY, 10, sunX, sunY, 110);
  sg.addColorStop(0, "rgba(255, 236, 160, 0.95)");
  sg.addColorStop(0.3, "rgba(255, 220, 120, 0.45)");
  sg.addColorStop(1, "rgba(255, 220, 120, 0)");
  g.fillStyle = sg;
  g.fillRect(sunX - 115, sunY - 115, 230, 230);
  g.fillStyle = "#ffdf7e";
  g.beginPath(); g.arc(sunX, sunY, 34, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 200;
    g.beginPath();
    g.ellipse(x, 88 + (i % 2) * 30, 56, 20, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = "#8fc46a";
  g.beginPath();
  g.moveTo(0, LOGICAL_H);
  g.lineTo(0, LOGICAL_H - 70);
  g.quadraticCurveTo(LOGICAL_W * 0.35, LOGICAL_H - 170, LOGICAL_W * 0.7, LOGICAL_H - 90);
  g.quadraticCurveTo(LOGICAL_W * 0.9, LOGICAL_H - 50, LOGICAL_W, LOGICAL_H - 100);
  g.lineTo(LOGICAL_W, LOGICAL_H);
  g.fill();
  g.fillStyle = "#6fae52";
  g.beginPath();
  g.moveTo(0, LOGICAL_H);
  g.lineTo(0, LOGICAL_H - 40);
  g.quadraticCurveTo(LOGICAL_W * 0.5, LOGICAL_H - 120, LOGICAL_W, LOGICAL_H - 60);
  g.lineTo(LOGICAL_W, LOGICAL_H);
  g.fill();
  g.strokeStyle = "rgba(60, 50, 30, 0.55)";
  g.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const bx = 620 + i * 55, by = 128 + i * 8;
    g.beginPath();
    g.moveTo(bx, by);
    g.quadraticCurveTo(bx + 8, by - 8, bx + 16, by);
    g.quadraticCurveTo(bx + 24, by + 8, bx + 32, by);
    g.stroke();
  }
}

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
  const m = document.getElementById("music-toggle");
  if (m) m.textContent = save.music !== false ? "🎵" : "🔕";
  if (m) m.title = t("musicToggle");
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

function makeMusicToggle() {
  const b = document.createElement("button");
  b.id = "music-toggle";
  b.className = "sound-toggle";
  b.textContent = save.music !== false ? "🎵" : "🔕";
  b.title = t("musicToggle");
  b.addEventListener("click", () => {
    save.music = save.music === false ? true : false;
    persist(save);
    applySoundPref();
    if (save.music !== false && save.sound !== false) { initAudio(); sfx.chime(); }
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
    b.innerHTML = `<span class="q-icon">${q.icon}</span><span class="q-title">${q.title}</span><span class="q-meta">${isDone ? t("stars3") : (q.piece ? "⭐ " + q.piece + " 🎁" : "")}</span><span class="q-state">${isDone ? "✅" : unlocked ? "▶" : "🔒"}</span>`;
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
makeMusicToggle();
if (!save.lang) showLangSelect();
else showTitle();
