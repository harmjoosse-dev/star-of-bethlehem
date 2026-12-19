import { sfx } from "./audio.js";
import { applyView } from "./view.js";
import { drawBackdrop as renderBackdrop } from "./backdrop.js";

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

    renderBackdrop(g, "night", performance.now());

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
      g.fillStyle = "rgba(0,0,0,0.3)";
      g.beginPath();
      g.ellipse(s.x, s.y + s.r * 0.85, s.r * 0.8, s.r * 0.28, 0, 0, Math.PI * 2);
      g.fill();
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
