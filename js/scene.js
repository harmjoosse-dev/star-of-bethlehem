import { sfx } from "./audio.js";
import { applyView } from "./view.js";

const SLOTS = [
  { piece: "star", x: 480, y: 62, r: 36 },
  { piece: "angel", x: 660, y: 115, r: 30 },
  { piece: "palm", x: 895, y: 330, r: 36 },
  { piece: "stable", x: 480, y: 330, r: 78 },
  { piece: "mary", x: 385, y: 365, r: 30 },
  { piece: "joseph", x: 575, y: 365, r: 30 },
  { piece: "baby", x: 480, y: 405, r: 26 },
  { piece: "manger", x: 480, y: 450, r: 30 },
  { piece: "shepherd", x: 150, y: 405, r: 30 },
  { piece: "sheep", x: 245, y: 440, r: 28 },
  { piece: "wiseman", x: 815, y: 405, r: 30 },
  { piece: "child", x: 330, y: 460, r: 28 }
];

export function startScene(ctx) {
  const ui = ctx.ui;
  ui.innerHTML = "";
  let selected = null;

  const bar = document.createElement("div");
  bar.className = "top-bar";
  bar.innerHTML = `<span>✨ ${ctx.t("nativityScene").replace("🎁 ", "")}</span><span>⭐ ${ctx.save.stars}</span>`;
  const side = document.createElement("div");
  side.className = "scene-side";
  const backBtn = document.createElement("button");
  backBtn.className = "secondary";
  backBtn.textContent = ctx.t("back");
  backBtn.addEventListener("click", () => { sfx.tap(); ctx.goHub(ctx.save.char); });
  side.appendChild(backBtn);
  const tray = document.createElement("div");
  tray.className = "scene-tray-left";
  side.appendChild(tray);
  ui.appendChild(bar);
  ui.appendChild(side);

  function rebuildTray() {
    tray.innerHTML = "";
    for (const p of ctx.content.pieces) {
      const unlocked = ctx.save.pieces.includes(p.id);
      const b = document.createElement("button");
      b.className = "tray-piece" + (unlocked ? "" : " locked") + (selected === p.id ? " selected" : "");
      b.textContent = unlocked ? p.emoji : "🔒";
      b.title = p.name;
      b.addEventListener("click", () => {
        sfx.tap();
        selected = unlocked ? (selected === p.id ? null : p.id) : null;
        rebuildTray();
      });
      tray.appendChild(b);
    }
  }
  rebuildTray();
  draw();

  function draw() {
    const g = ctx.canvas.getContext("2d");
    applyView(g);

    // Layer 1: night sky
    const grad = g.createLinearGradient(0, 0, 0, 540);
    grad.addColorStop(0, "#060a24");
    grad.addColorStop(0.55, "#16204e");
    grad.addColorStop(1, "#2c2340");
    g.fillStyle = grad;
    g.fillRect(0, 0, 960, 540);

    // Layer 2: stars
    g.fillStyle = "#fff8d8";
    for (let i = 0; i < 90; i++) {
      g.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(i * 3.7));
      g.fillRect((i * 149.3) % 960, (i * 83.1) % 290, 2, 2);
    }
    g.globalAlpha = 1;

    // Layer 3: moon
    const moonX = 120, moonY = 80;
    const mg = g.createRadialGradient(moonX, moonY, 6, moonX, moonY, 70);
    mg.addColorStop(0, "rgba(255, 246, 214, 0.7)");
    mg.addColorStop(1, "rgba(255, 246, 214, 0)");
    g.fillStyle = mg;
    g.fillRect(moonX - 75, moonY - 75, 150, 150);
    g.fillStyle = "#fff6d8";
    g.beginPath(); g.arc(moonX, moonY, 22, 0, Math.PI * 2); g.fill();

    // Layer 4: the Bethlehem star and its glow
    const glow = g.createRadialGradient(480, 62, 10, 480, 62, 150);
    glow.addColorStop(0, "rgba(255, 223, 128, 0.5)");
    glow.addColorStop(1, "rgba(255, 223, 128, 0)");
    g.fillStyle = glow;
    g.fillRect(300, 0, 360, 220);
    const tw = 0.6 + 0.4 * Math.sin(performance.now() / 300);
    g.save();
    g.translate(480, 62);
    g.shadowColor = "#ffdf80";
    g.shadowBlur = 30 + 22 * tw;
    g.fillStyle = "#ffe9a0";
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 36 : 16;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    g.restore();

    // Layer 5: far hills
    g.fillStyle = "#1c1836";
    g.beginPath();
    g.moveTo(0, 540);
    g.lineTo(0, 420);
    g.quadraticCurveTo(240, 330, 480, 410);
    g.quadraticCurveTo(720, 330, 960, 420);
    g.lineTo(960, 540);
    g.fill();

    // Layer 6: ground
    g.fillStyle = "#2a2138";
    g.beginPath();
    g.moveTo(0, 540);
    g.quadraticCurveTo(480, 440, 960, 470);
    g.lineTo(960, 540);
    g.fill();

    // Layer 7: the stable (back wall, then roof)
    g.fillStyle = "#241a10";
    g.fillRect(300, 200, 360, 270);
    g.strokeStyle = "rgba(120, 90, 50, 0.6)";
    g.lineWidth = 6;
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(300, 220 + i * 60);
      g.lineTo(660, 220 + i * 60);
      g.stroke();
    }
    g.fillStyle = "#2a2138";
    g.beginPath();
    g.moveTo(0, 540);
    g.lineTo(0, 470);
    g.quadraticCurveTo(480, 440, 960, 470);
    g.lineTo(960, 540);
    g.fill();
    g.fillStyle = "#332416";
    g.beginPath();
    g.moveTo(280, 210);
    g.lineTo(480, 140);
    g.lineTo(680, 210);
    g.closePath();
    g.fill();
    g.fillStyle = "#1c1428";
    g.fillRect(440, 380, 80, 90);

    // Layer 8: empty slots (drawn under the pieces)
    for (const s of SLOTS) {
      const pieceId = ctx.save.placements[SLOTS.indexOf(s)];
      g.setLineDash([7, 7]);
      g.strokeStyle = pieceId ? "rgba(245, 197, 66, 0.85)" : "rgba(255, 255, 255, 0.25)";
      g.fillStyle = pieceId ? "rgba(245, 197, 66, 0.14)" : "rgba(255, 255, 255, 0.05)";
      g.lineWidth = 2;
      g.beginPath();
      g.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.setLineDash([]);
    }

    // Layer 9: placed pieces, painted back-to-front by y for depth
    const placed = SLOTS
      .map((s, i) => ({ s, pieceId: ctx.save.placements[i] }))
      .filter((e) => e.pieceId)
      .sort((a, b) => a.s.y - b.s.y);
    for (const { s, pieceId } of placed) {
      const p = ctx.content.pieces.find((pp) => pp.id === pieceId);
      g.font = `${Math.round(s.r + 1.35)}px serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(p ? p.emoji : "⭐", s.x, s.y);
    }

    // Layer 10: hint
    g.fillStyle = "#b9c0e8";
    g.font = "16px 'Trebuchet MS', sans-serif";
    g.textAlign = "center";
    g.fillText(ctx.t("sceneHint"), 540, 528);
  }

  ctx.setMiniPointer((x, y) => {
    for (let i = 0; i < SLOTS.length; i++) {
      const s = SLOTS[i];
      const dx = x - s.x, dy = y - s.y;
      if (dx * dx + dy * dy <= (s.r + 8) * (s.r + 8)) {
        const current = ctx.save.placements[i];
        if (selected) {
          if (s.piece !== selected) { sfx.fail(); return; }
          for (const k of Object.keys(ctx.save.placements)) {
            if (ctx.save.placements[k] === selected && Number(k) !== i) delete ctx.save.placements[k];
          }
          ctx.save.placements[i] = selected;
          sfx.chime();
        } else if (current) {
          delete ctx.save.placements[i];
          sfx.tap();
        }
        ctx.persist(ctx.save);
        draw();
        return;
      }
    }
  });

  ctx.setSceneDraw(draw);
}
