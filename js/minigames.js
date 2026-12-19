import { LOGICAL_W, LOGICAL_H, SCENES } from "./data.js";
import { sfx, speak } from "./audio.js";
import { applyView } from "./view.js";
import { drawBackdrop } from "./backdrop.js";

function rand(min, max) { return min + Math.random() * (max - min); }

export function drawSceneBg(g, scene, now) { drawBackdrop(g, scene, now); }

function drawHud(g, leftText, rightText) {
  g.fillStyle = "rgba(7, 11, 38, 0.72)";
  g.beginPath();
  g.roundRect(LOGICAL_W / 2 - 240, 14, 480, 44, 22);
  g.fill();
  g.fillStyle = "#ffe9a8";
  g.font = "bold 22px 'Trebuchet MS', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(leftText, LOGICAL_W / 2 - 120, 37);
  g.fillText(rightText, LOGICAL_W / 2 + 120, 37);
}

function drawPrompt(g, text) {
  g.fillStyle = "rgba(7, 11, 38, 0.78)";
  g.beginPath();
  g.roundRect(LOGICAL_W / 2 - 330, LOGICAL_H - 66, 660, 46, 16);
  g.fill();
  g.fillStyle = "#f4f1e6";
  g.font = "19px 'Trebuchet MS', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, LOGICAL_W / 2, LOGICAL_H - 42);
}

function drawEndOverlay(g, success, message, t) {
  g.fillStyle = success ? "rgba(20, 60, 30, 0.82)" : "rgba(70, 25, 25, 0.82)";
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  g.fillStyle = success ? "#fff9a8" : "#ffd9d9";
  g.font = "bold 44px 'Trebuchet MS', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(success ? t("mgWellDone") : t("mgAlmost"), LOGICAL_W / 2, LOGICAL_H / 2 - 20);
  g.font = "24px 'Trebuchet MS', sans-serif";
  g.fillText(message || (success ? t("mgJourneyContinues") : t("mgTryAgain")), LOGICAL_W / 2, LOGICAL_H / 2 + 34);
}

function wrapText(g, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(" ");
  let line = "";
  let yy = y;
  g.textAlign = "center";
  g.textBaseline = "top";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (g.measureText(test).width > maxWidth && line) {
      g.fillText(line, x, yy);
      line = w;
      yy += lineHeight;
    } else line = test;
  }
  if (line) g.fillText(line, x, yy);
}

function starPoints(cx, cy, outerR, innerR, rot, points) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / points;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function drawStarShape(g, x, y, r, color, glowColor, glow) {
  g.save();
  if (glow) {
    g.shadowColor = glowColor;
    g.shadowBlur = glow;
  }
  g.fillStyle = color;
  g.beginPath();
  const pts = starPoints(x, y, r, r * 0.45, -Math.PI / 2, 5);
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
  g.fill();
  g.restore();
}

export function startMiniGame(canvas, game, cfg, promptText, onDone, scene, t, lang) {
  t = t || ((k) => k);
  lang = lang || "en";
  const g = canvas.getContext("2d");
  const bgScene = SCENES.includes(scene) ? scene : (game === "stars" ? "night" : game === "sheep" ? "hills" : game === "path" ? "day" : "night");
  let finished = false;
  let raf = null;
  let lastT = performance.now();
  let drawFrame = (() => {});
  let pointerHandler = null;

  function loop() {
    if (finished) return;
    applyView(g);
    drawFrame(performance.now());
    raf = requestAnimationFrame(loop);
  }

  function onVis() {
    if (document.hidden) {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    } else if (!finished && !raf) {
      lastT = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }
  document.addEventListener("visibilitychange", onVis);

  function finish(success, detail) {
    if (finished) return;
    finished = true;
    if (success) sfx.success(); else sfx.fail();
    const t0 = performance.now();
    (function endLoop() {
      if (finished) {
        applyView(g);
        drawFrame(performance.now());
        drawEndOverlay(g, success, detail, t);
        if (performance.now() - t0 < 1400) requestAnimationFrame(endLoop);
        else onDone(success);
      }
    })();
  }

  function startCountdown(onGo) {
    let n = 3;
    const iv = setInterval(() => {
      if (finished) { clearInterval(iv); return; }
      applyView(g);
      drawFrame(performance.now());
      if (n > 0) {
        g.fillStyle = "#fff9a8";
        g.font = "bold 90px 'Trebuchet MS', sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(String(n), LOGICAL_W / 2, LOGICAL_H / 2);
      }
      n--;
      if (n < 0) {
        clearInterval(iv);
        onGo();
      }
    }, 700);
  }

  function startTimer(time, onExpire) {
    const t0 = performance.now();
    const iv = setInterval(() => {
      if (finished) { clearInterval(iv); return; }
      if ((performance.now() - t0) / 1000 >= time) {
        clearInterval(iv);
        onExpire();
      }
    }, 200);
  }

  if (game === "stars") {
    const rounds = cfg.rounds || 6, time = cfg.time || 25;
    const SMALL = 6;
    let round = 0, started = false, stars = [], special = null;
    function spawn() {
      stars = [];
      special = null;
      const used = [];
      const place = (minR) => {
        for (let tries = 0; tries < 40; tries++) {
          const x = rand(60, LOGICAL_W - 60), y = rand(100, LOGICAL_H - 160);
          if (used.every((u) => (u.x - x) * (u.x - x) + (u.y - y) * (u.y - y) > minR * minR)) {
            used.push({ x, y });
            return { x, y };
          }
        }
        return { x: rand(60, LOGICAL_W - 60), y: rand(100, LOGICAL_H - 160) };
      };
      for (let i = 0; i < SMALL; i++) {
        const p = place(70);
        stars.push({ x: p.x, y: p.y, r: rand(9, 13), phase: rand(0, 6.28), special: false, clicked: false });
      }
      const sp = place(150);
      special = { x: sp.x, y: sp.y, r: rand(30, 38), phase: rand(0, 6.28), special: true };
      stars.push(special);
    }
    spawn();
    drawFrame = (now) => {
      drawSceneBg(g, bgScene, now);
      for (const s of stars) {
        if (s.special) {
          const tw = 0.5 + 0.5 * Math.sin(now / 140 + s.phase);
          drawStarShape(g, s.x, s.y, s.r * (1 + 0.12 * tw), `rgba(255, 214, 90, ${0.95})`, "#ffe9a0", 34 + 26 * tw);
          g.strokeStyle = `rgba(255, 220, 110, ${0.5 + 0.4 * tw})`;
          g.lineWidth = 3;
          g.beginPath();
          g.arc(s.x, s.y, s.r + 14 + 8 * tw, 0, Math.PI * 2);
          g.stroke();
        } else {
          const col = s.clicked ? "#e05545" : "#cfd8e8";
          g.globalAlpha = s.clicked ? 0.95 : 0.55 + 0.35 * Math.sin(now / 300 + s.phase);
          drawStarShape(g, s.x, s.y, s.r, col);
          g.globalAlpha = 1;
        }
      }
      const remain = started ? Math.max(0, time - (now - started) / 1000) : time;
      drawHud(g, t("mgStar", Math.min(round + 1, rounds), rounds), t("mgTime", Math.ceil(remain)));
      if (promptText) drawPrompt(g, promptText);
    };
    pointerHandler = (x, y) => {
      if (!started || finished) return;
      for (const s of stars) {
        if (s.special || s.clicked) continue;
        const dx = x - s.x, dy = y - s.y;
        if (dx * dx + dy * dy <= (s.r + 14) * (s.r + 14)) {
          s.clicked = true;
          sfx.tap();
          return;
        }
      }
      if (special) {
        const dx = x - special.x, dy = y - special.y;
        if (dx * dx + dy * dy <= (special.r + 18) * (special.r + 18)) {
          round++;
          sfx.star();
          if (round >= rounds) { finish(true, t("mgAllStars")); return; }
          spawn();
          return;
        }
      }
      sfx.tap();
    };
    raf = requestAnimationFrame(loop);
    startCountdown(() => {
      started = performance.now();
      startTimer(time, () => finish(round >= rounds, round >= rounds ? "" : t("mgFoundStars", round, rounds)));
    });
  }

  if (game === "sheep") {
    const total = cfg.count, time = cfg.time;
    const sheep = [];
    for (let i = 0; i < total; i++) {
      sheep.push({
        x: rand(80, LOGICAL_W - 80), y: rand(150, LOGICAL_H - 160),
        vx: rand(-1, 1) * rand(30, 70), vy: rand(-1, 1) * rand(20, 45),
        got: false, wob: rand(0, 6.28), golden: i === Math.floor(rand(0, total)) && total > 3
      });
    }
    let got = 0, started = false;
    drawFrame = (now) => {
      drawSceneBg(g, bgScene, now);
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      for (const s of sheep) {
        if (s.got) continue;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 50 || s.x > LOGICAL_W - 50) s.vx *= -1;
        if (s.y < 130 || s.y > LOGICAL_H - 150) s.vy *= -1;
        const bob = Math.sin(now / 220 + s.wob) * 4;
        // soft contact shadow
        g.fillStyle = "rgba(0,0,0,0.25)";
        g.beginPath();
        g.ellipse(s.x, s.y + 26, 20, 6, 0, 0, Math.PI * 2);
        g.fill();
        g.font = s.golden ? "52px serif" : "46px serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        if (s.golden) {
          g.save();
          g.shadowColor = "#ffe9a0";
          g.shadowBlur = 18 + 10 * Math.sin(now / 200);
          g.fillText("🐑", s.x, s.y + bob);
          g.restore();
        } else {
          g.fillText("🐑", s.x, s.y + bob);
        }
      }
      const remain = started ? Math.max(0, time - (now - started) / 1000) : time;
      drawHud(g, t("mgSheep", got, total) + (sheep.some((s) => s.golden && !s.got) ? " ✨" : ""), t("mgTime", Math.ceil(remain)));
      if (promptText) drawPrompt(g, promptText);
    };
    pointerHandler = (x, y) => {
      if (!started || finished) return;
      for (const s of sheep) {
        if (s.got) continue;
        const dx = x - s.x, dy = y - s.y;
        if (dx * dx + dy * dy <= 36 * 36) {
          s.got = true;
          got += s.golden ? 2 : 1;
          sfx.sheep();
          if (got >= total) { finish(true, t("mgAllSheep", total)); return; }
          return;
        }
      }
      sfx.tap();
    };
    raf = requestAnimationFrame(loop);
    startCountdown(() => {
      started = performance.now();
      startTimer(time, () => finish(got >= total, t("mgOnlySheep", got, total)));
    });
  }

  if (game === "path") {
    const n = cfg.tiles, time = cfg.time;
    const cols = 4, rows = 3;
    const cw = 150, ch = 100;
    const ox = (LOGICAL_W - cols * cw) / 2;
    const oy = 100;
    const order = [];
    const used = new Set();
    while (order.length < n) {
      const idx = Math.floor(rand(0, cols * rows));
      if (used.has(idx)) continue;
      used.add(idx);
      order.push(idx);
    }
    const tiles = order.map((idx, i) => ({
      idx, num: i + 1,
      x: ox + (idx % cols) * cw + 12, y: oy + Math.floor(idx / cols) * ch + 12,
      w: cw - 24, h: ch - 24
    }));
    let next = 1, started = false;
    const trail = [];
    drawFrame = (now) => {
      drawSceneBg(g, bgScene, now);
      g.fillStyle = "rgba(20, 14, 8, 0.45)";
      g.beginPath();
      g.roundRect(ox - 16, oy - 16, cols * cw + 32, rows * ch + 32, 18);
      g.fill();
      if (trail.length > 1) {
        g.strokeStyle = "rgba(255, 215, 110, 0.85)";
        g.lineWidth = 6;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(trail[0].x + trail[0].w / 2, trail[0].y + trail[0].h / 2);
        for (let i = 1; i < trail.length; i++) g.lineTo(trail[i].x + trail[i].w / 2, trail[i].y + trail[i].h / 2);
        g.stroke();
      }
      for (const tile of tiles) {
        const glow = 0.5 + 0.5 * Math.sin(now / 200 + tile.idx);
        if (tile.num < next) {
          g.fillStyle = "#8fd18f";
          g.shadowBlur = 0;
        } else if (tile.num === next) {
          g.fillStyle = `rgba(245, 197, 66, ${0.6 + 0.4 * glow})`;
          g.shadowColor = "#f4c542";
          g.shadowBlur = 18;
        } else {
          g.fillStyle = "rgba(30, 25, 15, 0.65)";
          g.shadowBlur = 0;
        }
        g.beginPath();
        g.roundRect(tile.x, tile.y, tile.w, tile.h, 12);
        g.fill();
        g.shadowBlur = 0;
        if (tile.num >= next) {
          g.fillStyle = "#0b1030";
          g.font = "bold 34px 'Trebuchet MS', sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(String(tile.num), tile.x + tile.w / 2, tile.y + tile.h / 2);
        }
      }
      if (next > n) {
        g.save();
        g.globalAlpha = 0.55 + 0.35 * Math.sin(now / 180);
        g.fillStyle = "#ffe9a0";
        g.font = "bold 40px 'Trebuchet MS', sans-serif";
        g.textAlign = "center";
        g.fillText(`⭐ ${t("mgPathLit")} ⭐`, LOGICAL_W / 2, oy + rows * ch + 44);
        g.restore();
      }
      const remain = started ? Math.max(0, time - (now - started) / 1000) : time;
      drawHud(g, t("mgStep", Math.min(next, n), n), t("mgTime", Math.ceil(remain)));
      if (promptText) drawPrompt(g, promptText);
    };
    pointerHandler = (x, y) => {
      if (!started || finished) return;
      for (const tile of tiles) {
        if (tile.num !== next) continue;
        if (x >= tile.x && x <= tile.x + tile.w && y >= tile.y && y <= tile.y + tile.h) {
          next++;
          trail.push(tile);
          sfx.chime();
          if (next > n) { finish(true, t("mgPathLit")); return; }
          return;
        }
      }
      sfx.tap();
    };
    raf = requestAnimationFrame(loop);
    startCountdown(() => {
      started = performance.now();
      startTimer(time, () => finish(false, t("mgReachedStep", next - 1, n)));
    });
  }

  if (game === "quiz") {
    // Shuffle options at runtime so the correct answer is not always the first option.
    const questions = cfg.questions.map((q) => {
      const idx = [0, 1, 2];
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      return { ...q, options: idx.map((i) => q.options[i]), answer: idx.indexOf(q.answer) };
    });
    let qi = 0, correct = 0, feedback = null;
    let nextBtn = null;
    let helpOpen = false;
    const opts = [];
    const bw = 560, bh = 52, gap = 10;
    const x0 = (LOGICAL_W - bw) / 2;
    const y0 = 268;
    for (let i = 0; i < 3; i++) opts.push({ x: x0, y: y0 + i * (bh + gap), w: bw, h: bh });
    const helpBtn = { x: LOGICAL_W - 190, y: 16, w: 170, h: 42 };
    drawFrame = () => {
      drawSceneBg(g, bgScene, performance.now());
      const cur = questions[Math.min(qi, questions.length - 1)];
      const qNum = Math.min(qi + 1, questions.length);
      g.fillStyle = "#f5c542";
      g.font = "bold 20px 'Trebuchet MS', sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(`${t("mgQuestion", qNum, questions.length)}   •   ${t("mgCorrect", correct)}`, LOGICAL_W / 2 - 60, 37);
      g.fillStyle = "rgba(126, 200, 255, 0.18)";
      g.strokeStyle = "rgba(126, 200, 255, 0.7)";
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(helpBtn.x, helpBtn.y, helpBtn.w, helpBtn.h, 12);
      g.fill();
      g.stroke();
      g.fillStyle = "#bfe4ff";
      g.font = "bold 17px 'Trebuchet MS', sans-serif";
      g.fillText(`💡 ${cur.ref || t("mgHelp")}`, helpBtn.x + helpBtn.w / 2, helpBtn.y + helpBtn.h / 2);
      g.fillStyle = "#f4f1e6";
      g.font = "bold 25px 'Trebuchet MS', sans-serif";
      wrapText(g, cur.q, LOGICAL_W / 2, 100, 720, 32);
      for (let i = 0; i < opts.length; i++) {
        const r = opts[i];
        g.fillStyle = "rgba(245, 197, 66, 0.16)";
        g.strokeStyle = "rgba(245, 197, 66, 0.6)";
        g.lineWidth = 2;
        g.beginPath();
        g.roundRect(r.x, r.y, r.w, r.h, 14);
        g.fill();
        g.stroke();
        g.fillStyle = "#fff9a8";
        g.font = "20px 'Trebuchet MS', sans-serif";
        g.fillText(cur.options[i], r.x + r.w / 2, r.y + r.h / 2);
      }
      if (feedback) {
        g.fillStyle = feedback.ok ? "rgba(20, 60, 30, 0.85)" : "rgba(70, 25, 25, 0.85)";
        g.beginPath();
        g.roundRect(LOGICAL_W / 2 - 350, 438, 700, 62, 14);
        g.fill();
        g.fillStyle = feedback.ok ? "#d9ffd9" : "#ffd9d9";
        g.font = "17px 'Trebuchet MS', sans-serif";
        wrapText(g, (feedback.ok ? "✔ " : "✖ ") + feedback.note, LOGICAL_W / 2, 446, 660, 21);
        if (feedback.pending) {
          nextBtn = { x: LOGICAL_W / 2 - 90, y: 514, w: 180, h: 44 };
          g.fillStyle = "rgba(245, 197, 66, 0.92)";
          g.beginPath();
          g.roundRect(nextBtn.x, nextBtn.y, nextBtn.w, nextBtn.h, 12);
          g.fill();
          g.fillStyle = "#0b1030";
          g.font = "bold 20px 'Trebuchet MS', sans-serif";
          g.fillText(t("next"), nextBtn.x + nextBtn.w / 2, nextBtn.y + nextBtn.h / 2);
        }
      }
      if (helpOpen) {
        g.fillStyle = "rgba(7, 11, 38, 0.92)";
        g.beginPath();
        g.roundRect(LOGICAL_W / 2 - 360, 120, 720, 240, 18);
        g.fill();
        g.strokeStyle = "#f5c542";
        g.lineWidth = 2;
        g.stroke();
        g.fillStyle = "#f5c542";
        g.font = "bold 20px 'Trebuchet MS', sans-serif";
        g.fillText(`💡 ${cur.ref}`, LOGICAL_W / 2, 152);
        g.fillStyle = "#f4f1e6";
        g.font = "18px 'Trebuchet MS', sans-serif";
        wrapText(g, cur.verse || "", LOGICAL_W / 2, 185, 660, 26);
        g.fillStyle = "#b9c0e8";
        g.font = "15px 'Trebuchet MS', sans-serif";
        g.fillText(t("mgTapToClose"), LOGICAL_W / 2, 330);
      }
      if (promptText && !helpOpen) drawPrompt(g, promptText);
    };
    pointerHandler = (x, y) => {
      if (finished) return;
      if (helpOpen) { helpOpen = false; sfx.tap(); return; }
      if (x >= helpBtn.x && x <= helpBtn.x + helpBtn.w && y >= helpBtn.y && y <= helpBtn.y + helpBtn.h) {
        helpOpen = true;
        sfx.chime();
        return;
      }
      if (feedback) {
        if (feedback.pending && nextBtn && x >= nextBtn.x && x <= nextBtn.x + nextBtn.w && y >= nextBtn.y && y <= nextBtn.y + nextBtn.h) {
          feedback = null;
          finish(correct >= Math.ceil(questions.length * 0.67), t("mgCorrectCount", correct, questions.length));
        }
        return;
      }
      const q = questions[qi];
      for (let i = 0; i < opts.length; i++) {
        const r = opts[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          const ok = i === q.answer;
          if (ok) { correct++; sfx.chime(); } else { sfx.fail(); }
          feedback = { ok, note: q.note || "", pending: qi + 1 >= questions.length };
          if (q.note) speak(q.note, lang);
          if (qi + 1 < questions.length) {
            const captured = qi + 1;
            setTimeout(() => {
              if (finished) return;
              feedback = null;
              qi = captured;
            }, 2200);
          }
          return;
        }
      }
      sfx.tap();
    };
    raf = requestAnimationFrame(loop);
  }

  return {
    stop() {
      finished = true;
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    },
    pointer(x, y) {
      if (pointerHandler) pointerHandler(x, y);
    }
  };
}
