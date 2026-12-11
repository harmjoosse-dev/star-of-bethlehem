import { rankFor } from "./data.js";
import { sfx, speak, stopSpeaking } from "./audio.js";
import { startMiniGame } from "./minigames.js";

export function startQuest(ctx, charId, questId) {
  const quest = ctx.content.quests[questId];
  const char = ctx.content.characters.find((c) => c.id === charId);
  const t = ctx.t;
  let idx = 0;
  let bonus = 0;
  let typeTimer = null;
  let mini = null;

  const ui = ctx.ui;

  function clearUI() {
    ui.innerHTML = "";
    stopSpeaking();
    if (mini) { mini.stop(); mini = null; }
  }

  function stopTyping() { if (typeTimer) { clearInterval(typeTimer); typeTimer = null; } }

  function showDialogue(who, text, after) {
    stopTyping();
    clearUI();
    ctx.drawBackdrop("night");
    const dlg = document.createElement("div");
    dlg.id = "dlg";
    dlg.innerHTML = `
      <div id="dlg-who"></div>
      <div id="dlg-text"></div>
      <div id="dlg-actions"><button id="dlg-next">${t("next")}</button></div>
    `;
    ui.appendChild(dlg);
    const whoEl = dlg.querySelector("#dlg-who");
    const textEl = dlg.querySelector("#dlg-text");
    const nextBtn = dlg.querySelector("#dlg-next");
    whoEl.textContent = who === "Narrator" ? "📖" : who;
    let shown = 0;
    const full = text;
    speak(text, ctx.lang);
    const type = () => {
      shown += 2;
      textEl.textContent = full.slice(0, shown);
      if (shown >= full.length) stopTyping();
    };
    typeTimer = setInterval(type, 26);
    type();
    const advance = () => {
      sfx.tap();
      if (shown < full.length) {
        stopTyping();
        stopSpeaking();
        shown = full.length;
        textEl.textContent = full;
        return;
      }
      stopSpeaking();
      if (after) after();
    };
    nextBtn.addEventListener("click", (e) => { e.stopPropagation(); advance(); });
    textEl.addEventListener("click", advance);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) advance(); });
  }

  function showChoice(step) {
    stopTyping();
    clearUI();
    ctx.drawBackdrop("night");
    const dlg = document.createElement("div");
    dlg.id = "dlg";
    dlg.innerHTML = `
      <div id="dlg-who">${char.name}</div>
      <div id="dlg-text">${step.text}</div>
      <div id="dlg-actions" style="flex-direction:column;align-items:stretch"></div>
    `;
    ui.appendChild(dlg);
    speak(step.text, ctx.lang);
    const actions = dlg.querySelector("#dlg-actions");
    for (const opt of step.options) {
      const b = document.createElement("button");
      b.className = "choice-btn";
      b.textContent = opt.label + (opt.stars ? ` (+${opt.stars} ⭐)` : "");
      b.addEventListener("click", () => {
        bonus += opt.stars || 0;
        sfx.chime();
        showDialogue("Narrator", opt.reply, nextStep);
      });
      actions.appendChild(b);
    }
  }

  function runGameStep(step) {
    stopTyping();
    clearUI();
    mini = startMiniGame(ctx.canvas, step.game, step.cfg, step.text, (success) => {
      mini = null;
      if (success) {
        bonus += 5;
        showDialogue("Narrator", t("gameBonus"), nextStep);
      } else {
        showFail(step);
      }
    }, step.scene, ctx.t, ctx.lang);
  }

  function showFail(step) {
    stopTyping();
    clearUI();
    ctx.drawBackdrop("night");
    const dlg = document.createElement("div");
    dlg.id = "dlg";
    dlg.innerHTML = `
      <div id="dlg-who">🌟</div>
      <div id="dlg-text">${t("failText")}</div>
      <div id="dlg-actions">
        <button class="secondary" id="btn-continue-half">${t("continueHalf")}</button>
        <button id="btn-retry">${t("tryAgain")}</button>
      </div>
    `;
    ui.appendChild(dlg);
    dlg.querySelector("#btn-retry").addEventListener("click", () => { sfx.tap(); runGameStep(step); });
    dlg.querySelector("#btn-continue-half").addEventListener("click", () => {
      sfx.tap();
      bonus += 2;
      nextStep();
    });
  }

  function showRankCelebration(rank, done) {
    clearUI();
    ctx.drawBackdrop("night");
    sfx.fanfare();
    const ov = document.createElement("div");
    ov.className = "rank-celebration";
    let confetti = "";
    for (let i = 0; i < 26; i++) {
      const left = (i * 137.5) % 100;
      const delay = (i % 13) * 0.12;
      const dur = 1.6 + (i % 5) * 0.35;
      confetti += `<span class="confetti-star" style="left:${left}%;animation-delay:${delay}s;animation-duration:${dur}s">${i % 3 === 0 ? "⭐" : i % 3 === 1 ? "✨" : "🌟"}</span>`;
    }
    ov.innerHTML = `
      ${confetti}
      <div class="rank-celebration-inner">
        <div class="rank-celebration-title">${t("rankCelebration")}</div>
        <div class="rank-celebration-rank">${rank.name}</div>
        <div class="rank-celebration-sub">${t("rankCelebrationSub")}</div>
        <div class="rank-celebration-hint">${t("tapToClose")}</div>
      </div>
    `;
    ui.appendChild(ov);
    const close = () => { sfx.tap(); ov.remove(); done(); };
    ov.addEventListener("click", close);
    setTimeout(() => { ov.classList.add("show"); }, 30);
  }

  function finishQuest() {
    stopTyping();
    clearUI();
    const firstTime = !(ctx.save.completed[charId] || []).includes(questId);
    const earned = firstTime ? quest.stars + bonus : 0;
    if (firstTime) {
      ctx.save.stars += earned;
      if (!ctx.save.completed[charId]) ctx.save.completed[charId] = [];
      if (!ctx.save.completed[charId].includes(questId)) ctx.save.completed[charId].push(questId);
      if (quest.piece && !ctx.save.pieces.includes(quest.piece)) ctx.save.pieces.push(quest.piece);
      ctx.persist(ctx.save);
    }
    const afterRank = rankFor(ctx.content.ranks, ctx.save.stars);
    const beforeRank = rankFor(ctx.content.ranks, ctx.save.stars - earned);
    ctx.drawBackdrop("night");
    const panel = document.createElement("div");
    panel.className = "screen";
    const pieceMsg = firstTime && quest.piece
      ? `<div class="hint">${t("pieceUnlocked", ctx.pieceEmoji(quest.piece))}</div>`
      : "";
    const rankMsg = afterRank.name !== beforeRank.name
      ? `<div class="rank-badge">${t("newRank", afterRank.name)}</div>`
      : "";
    panel.innerHTML = `
      <div class="panel" style="display:flex;flex-direction:column;align-items:center;gap:10px;max-width:92vw">
        <div style="font-size:clamp(22px,4vw,32px)">${quest.icon} ${quest.title} ${t("complete")}</div>
        <div class="reward-stars">${firstTime ? t("stars3") + `  +${earned} ⭐` : t("replayed")}</div>
        ${pieceMsg}
        ${rankMsg}
        <div class="stat-row"><span>${t("totalStars", ctx.save.stars)}</span><span>${t("rank", afterRank.name)}</span></div>
        <button id="btn-hub">${t("backToJourney")}</button>
      </div>
    `;
    ui.appendChild(panel);
    sfx.success();
    panel.querySelector("#btn-hub").addEventListener("click", () => { sfx.tap(); ctx.goHub(charId); });
    if (firstTime && afterRank.name !== beforeRank.name) {
      showRankCelebration(afterRank, () => { panel.remove(); ctx.goHub(charId); });
    }
  }

  function nextStep() {
    if (idx === 0 && quest.intro) {
      idx++;
      showDialogue("Narrator", quest.intro, nextStep);
      return;
    }
    if (idx >= quest.steps.length) { finishQuest(); return; }
    const step = quest.steps[idx];
    idx++;
    if (step.t === "d") showDialogue(step.who, step.text, nextStep);
    else if (step.t === "choice") showChoice(step);
    else if (step.t === "game") runGameStep(step);
    else nextStep();
  }

  ctx.setMiniPointer((x, y) => { if (mini && mini.pointer) mini.pointer(x, y); });
  nextStep();
}
