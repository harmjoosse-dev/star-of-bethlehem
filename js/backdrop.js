import { LOGICAL_W, LOGICAL_H } from "./data.js";

// Seeded RNG so scenes are consistent between frames but not gridded.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEED = 20261225;

// Strict palette per scene: 5-6 colours, one warm light source.
const PAL = {
  night:  { sky: ["#060a24", "#101a45", "#252f63"], far: "#2b3566", layers: ["#232c5e", "#1a2148", "#131938", "#0d1229"], light: "#ffdf80", glow: "rgba(255, 223, 128, 0.5)" },
  day:    { sky: ["#79c4f0", "#cfe9f8", "#efe3bd"], far: "#dcead9", layers: ["#b3d194", "#8ab86a", "#6da352", "#527f3f"], light: "#ffdf7e", glow: "rgba(255, 223, 126, 0.55)" },
  desert: { sky: ["#0a0e2e", "#4a3560", "#a8763e"], far: "#c99a5b", layers: ["#cf9f5e", "#b57f42", "#96632f", "#6f4520"], light: "#ffe9b8", glow: "rgba(255, 233, 184, 0.45)" },
  hills:  { sky: ["#0c1240", "#24407a", "#3d5a3a"], far: "#4a6446", layers: ["#46603c", "#37492f", "#2a3a26", "#1e2b1c"], light: "#ffe9b8", glow: "rgba(255, 233, 184, 0.4)" },
  stable: { sky: ["#17100a", "#2e2114", "#4a3520"], far: "#3a2c1c", layers: ["#33261a", "#2a1f14", "#20170f"], light: "#ffca6a", glow: "rgba(255, 202, 106, 0.55)" },
  town:   { sky: ["#0a0e2e", "#232a5e", "#4a3b28"], far: "#3a3050", layers: ["#2f2745", "#262038", "#1c1836", "#141026"], light: "#ffd97a", glow: "rgba(255, 217, 122, 0.45)" }
};

// Ridgeline as a sum of sine waves with jitter; returns y(x).
function ridgeFn(rng, baseY, amp) {
  const f1 = 0.003 + rng() * 0.004, f2 = 0.009 + rng() * 0.008, f3 = 0.02 + rng() * 0.02;
  const p1 = rng() * 6.283, p2 = rng() * 6.283, p3 = rng() * 6.283;
  const a1 = amp, a2 = amp * (0.4 + rng() * 0.2), a3 = amp * (0.15 + rng() * 0.15);
  return (x) => baseY - Math.sin(x * f1 + p1) * a1 - Math.sin(x * f2 + p2) * a2 - Math.sin(x * f3 + p3) * a3;
}

function fillRidge(g, yFn, color) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(0, LOGICAL_H);
  for (let x = 0; x <= LOGICAL_W; x += 16) g.lineTo(x, yFn(x));
  g.lineTo(LOGICAL_W, LOGICAL_H);
  g.closePath();
  g.fill();
}

function skyGradient(g, stops) {
  const grad = g.createLinearGradient(0, 0, 0, LOGICAL_H);
  stops.forEach((c, i) => grad.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = grad;
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
}

function blend(hex, target, f) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const a = p(hex), b = p(target);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(",")})`;
}

let grainTile = null;
function getGrain() {
  if (grainTile) return grainTile;
  const c = document.createElement("canvas");
  c.width = 128; c.height = 128;
  const g = c.getContext("2d");
  const img = g.createImageData(128, 128);
  const rng = mulberry32(SEED ^ 0x9e37);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 200 + rng() * 55;
    img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  grainTile = c;
  return c;
}

function vignetteAndGrain(g) {
  const v = g.createRadialGradient(LOGICAL_W / 2, LOGICAL_H / 2, LOGICAL_H * 0.35, LOGICAL_W / 2, LOGICAL_H / 2, LOGICAL_H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.32)");
  g.fillStyle = v;
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  g.globalAlpha = 0.05;
  g.fillStyle = g.createPattern(getGrain(), "repeat");
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  g.globalAlpha = 1;
}

function drawMoon(g, rng, x, y, r) {
  const mg = g.createRadialGradient(x, y, r * 0.3, x, y, r * 3);
  mg.addColorStop(0, "rgba(255, 246, 214, 0.55)");
  mg.addColorStop(1, "rgba(255, 246, 214, 0)");
  g.fillStyle = mg;
  g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  g.fillStyle = "#fff6d8";
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(210, 190, 150, 0.5)";
  g.beginPath(); g.arc(x - r * 0.3, y - r * 0.2, r * 0.22, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(x + r * 0.35, y + r * 0.3, r * 0.16, 0, Math.PI * 2); g.fill();
}

function drawBethlehemStar(g, x, y, r) {
  const glow = g.createRadialGradient(x, y, r * 0.2, x, y, r * 4);
  glow.addColorStop(0, "rgba(255, 223, 128, 0.6)");
  glow.addColorStop(1, "rgba(255, 223, 128, 0)");
  g.fillStyle = glow;
  g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  // long-rayed 8-point star
  g.fillStyle = "#ffe9a0";
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const rr = i % 2 === 0 ? r : r * 0.28;
    const a = -Math.PI / 2 + (i * Math.PI) / 8;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath(); g.fill();
  // beam of light down toward the scene
  const beam = g.createLinearGradient(x, y, x, LOGICAL_H);
  beam.addColorStop(0, "rgba(255, 233, 160, 0.28)");
  beam.addColorStop(1, "rgba(255, 233, 160, 0)");
  g.fillStyle = beam;
  g.beginPath();
  g.moveTo(x - r * 0.25, y);
  g.lineTo(x + r * 0.25, y);
  g.lineTo(x + 60, LOGICAL_H);
  g.lineTo(x - 60, LOGICAL_H);
  g.closePath(); g.fill();
}

function drawTown(g, rng, rects) {
  // flat-roofed limestone houses
  const n = 5 + Math.floor(rng() * 2);
  for (let i = 0; i < n; i++) {
    const w = 110 + rng() * 90;
    const h = 110 + rng() * 80;
    const x = 30 + i * (LOGICAL_W - 120) / (n - 1) + (rng() - 0.5) * 40;
    const y = LOGICAL_H - 60 - h;
    g.fillStyle = i % 2 ? "#8d8272" : "#7d7466";
    g.fillRect(x, y, w, h);
    g.fillStyle = "#5d564a"; // flat roof parapet
    g.fillRect(x - 6, y - 12, w + 12, 16);
    const cols = 2 + Math.floor(rng() * 2);
    for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < cols; wx++) {
      if (rng() > 0.35) {
        const rx = x + 14 + wx * ((w - 28) / cols), ry = y + 24 + wy * 44;
        g.fillStyle = "rgba(255, 217, 122, 0.9)"; // windows (warm light source)
        g.fillRect(rx, ry, 16, 22);
        if (rects) rects.push({ x: rx, y: ry, w: 16, h: 22 });
      }
    }
  }
  g.fillStyle = "#3a2f22";
  g.fillRect(0, LOGICAL_H - 60, LOGICAL_W, 60);
}

function drawCaveStable(g, rng) {
  // cave-style stable: dark rock with an opening spilling warm light
  g.fillStyle = "#1c130c";
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  const cx = LOGICAL_W / 2, cy = LOGICAL_H - 130, w = 300, h = 210;
  const glow = g.createRadialGradient(cx, cy, 10, cx, cy, 260);
  glow.addColorStop(0, "rgba(255, 202, 106, 0.75)");
  glow.addColorStop(0.5, "rgba(255, 190, 90, 0.25)");
  glow.addColorStop(1, "rgba(255, 190, 90, 0)");
  g.fillStyle = glow;
  g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  // rock around the opening
  g.fillStyle = "#241a10";
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(LOGICAL_W, 0); g.lineTo(LOGICAL_W, LOGICAL_H); g.lineTo(0, LOGICAL_H);
  g.moveTo(cx - w / 2, LOGICAL_H);
  g.lineTo(cx - w / 2, cy - h / 2);
  g.quadraticCurveTo(cx, cy - h / 2 - 70, cx + w / 2, cy - h / 2);
  g.lineTo(cx + w / 2, LOGICAL_H);
  g.closePath();
  g.fill("evenodd");
  // warm opening
  const og = g.createLinearGradient(cx, cy - h / 2, cx, LOGICAL_H);
  og.addColorStop(0, "#ffca6a");
  og.addColorStop(1, "#a06a2c");
  g.fillStyle = og;
  g.beginPath();
  g.moveTo(cx - w / 2 + 20, LOGICAL_H);
  g.lineTo(cx - w / 2 + 20, cy - h / 2 + 20);
  g.quadraticCurveTo(cx, cy - h / 2 - 40, cx + w / 2 - 20, cy - h / 2 + 20);
  g.lineTo(cx + w / 2 - 20, LOGICAL_H);
  g.closePath(); g.fill();
  // scattered rocks
  for (let i = 0; i < 8; i++) {
    g.fillStyle = "rgba(60, 45, 28, 0.8)";
    g.beginPath();
    g.ellipse(rng() * LOGICAL_W, LOGICAL_H - 10 - rng() * 30, 8 + rng() * 22, 5 + rng() * 10, 0, 0, Math.PI * 2);
    g.fill();
  }
}

function drawTerraces(g, rng) {
  // olive terraces with stone walls
  for (let i = 0; i < 4; i++) {
    const yFn = ridgeFn(rng, LOGICAL_H - 40 - i * 55, 34 - i * 6);
    fillRidge(g, yFn, PAL.hills.layers[Math.min(i, 3)]);
    g.strokeStyle = "rgba(200, 190, 160, 0.35)";
    g.lineWidth = 3;
    g.beginPath();
    for (let x = 0; x <= LOGICAL_W; x += 16) { const y = yFn(x); if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
    // stone wall dots
    g.fillStyle = "rgba(190, 180, 150, 0.5)";
    for (let x = 20 + rng() * 40; x < LOGICAL_W; x += 46 + rng() * 30) {
      g.fillRect(x, yFn(x) - 4, 7, 5);
    }
  }
  // olive trees
  for (let i = 0; i < 5; i++) {
    const tx = 60 + rng() * (LOGICAL_W - 120);
    const ty = LOGICAL_H - 60 - rng() * 160;
    g.fillStyle = "#4a3520";
    g.fillRect(tx - 3, ty, 6, 26);
    g.fillStyle = "#5d7a42";
    g.beginPath(); g.arc(tx, ty - 8, 16 + rng() * 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#6f8f4e";
    g.beginPath(); g.arc(tx - 6, ty - 14, 9, 0, Math.PI * 2); g.fill();
  }
}

function drawDunes(g, rng) {
  for (let i = 0; i < 4; i++) {
    const yFn = ridgeFn(rng, LOGICAL_H - 30 - i * 60, 46 - i * 8);
    fillRidge(g, yFn, PAL.desert.layers[Math.min(i, 3)]);
    // lit edge on the dune crest
    g.strokeStyle = "rgba(255, 233, 184, 0.5)";
    g.lineWidth = 3;
    g.beginPath();
    for (let x = 0; x <= LOGICAL_W; x += 16) { const y = yFn(x); if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
  }
}

function renderStatic(g, scene) {
  const rng = mulberry32(SEED + scene.length * 7919 + scene.charCodeAt(0));
  const pal = PAL[scene] || PAL.night;
  skyGradient(g, pal.sky);

  if (scene === "night") {
    for (let i = 0; i < 90; i++) {
      g.globalAlpha = 0.25 + rng() * 0.6;
      g.fillStyle = "#fff8d8";
      g.fillRect(rng() * LOGICAL_W, rng() * LOGICAL_H * 0.72, rng() > 0.85 ? 2.6 : 1.6, rng() > 0.85 ? 2.6 : 1.6);
    }
    g.globalAlpha = 1;
    drawMoon(g, rng, LOGICAL_W * (0.75 + rng() * 0.15), 80 + rng() * 30, 24);
    drawBethlehemStar(g, LOGICAL_W * 0.78, 100, 30);
  } else if (scene === "day") {
    const sg = g.createRadialGradient(LOGICAL_W * 0.16, 90, 8, LOGICAL_W * 0.16, 90, 120);
    sg.addColorStop(0, "rgba(255, 236, 160, 0.95)");
    sg.addColorStop(1, "rgba(255, 236, 160, 0)");
    g.fillStyle = sg;
    g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    g.fillStyle = "#ffdf7e";
    g.beginPath(); g.arc(LOGICAL_W * 0.16, 90, 32, 0, Math.PI * 2); g.fill();
  } else if (scene === "desert") {
    drawMoon(g, rng, LOGICAL_W * 0.85, 85, 26);
  } else if (scene === "town") {
    for (let i = 0; i < 70; i++) {
      g.globalAlpha = 0.2 + rng() * 0.5;
      g.fillStyle = "#fff8d8";
      g.fillRect(rng() * LOGICAL_W, rng() * LOGICAL_H * 0.6, 1.6, 1.6);
    }
    g.globalAlpha = 1;
  }

  // ridgeline layers, farther = lighter/bluer (blend toward sky bottom)
  // (skipped for the stable interior — the cave is drawn on top below)
  const skyBottom = pal.sky[pal.sky.length - 1];
  if (scene !== "stable") {
    const nLayers = 4;
    for (let i = 0; i < nLayers; i++) {
      const yFn = ridgeFn(rng, LOGICAL_H - 30 - i * 48 + (i === 0 ? 30 : 0), 60 - i * 10);
      const col = blend(pal.layers[Math.min(i, pal.layers.length - 1)], skyBottom, 0.45 - i * 0.12);
      fillRidge(g, yFn, col);
    }
  }

  if (scene === "town") { windowRects.set("town", []); drawTown(g, rng, windowRects.get("town")); }
  if (scene === "hills") drawTerraces(g, rng);
  if (scene === "desert") drawDunes(g, rng);
  if (scene === "stable") drawCaveStable(g, rng);

  vignetteAndGrain(g);
}

const staticCache = new Map();
const windowRects = new Map();
function getStatic(scene) {
  if (!staticCache.has(scene)) {
    const c = document.createElement("canvas");
    c.width = LOGICAL_W; c.height = LOGICAL_H;
    renderStatic(c.getContext("2d"), scene);
    staticCache.set(scene, c);
  }
  return staticCache.get(scene);
}

// Animated overlays drawn on top of the cached static layer.
function drawOverlay(g, scene, now) {
  const rng = mulberry32(SEED ^ 0x51f7);
  if (scene === "night") {
    for (let i = 0; i < 30; i++) {
      const x = rng() * LOGICAL_W, y = rng() * LOGICAL_H * 0.7;
      g.globalAlpha = 0.15 + 0.55 * Math.abs(Math.sin(now / 600 + i * 1.7));
      g.fillStyle = "#fff8d8";
      g.fillRect(x, y, 2, 2);
    }
    g.globalAlpha = 1;
    const tw = 0.6 + 0.4 * Math.sin(now / 300);
    g.save();
    g.globalAlpha = 0.5 + 0.5 * tw;
    drawBethlehemStar(g, LOGICAL_W * 0.78, 100, 26 + 6 * tw);
    g.restore();
  } else if (scene === "day") {
    g.fillStyle = "rgba(255,255,255,0.85)";
    for (let i = 0; i < 4; i++) {
      const speed = 8 + i * 3;
      const x = ((now / 1000 * speed + i * 260) % (LOGICAL_W + 160)) - 80;
      const y = 70 + (i % 2) * 46;
      g.beginPath();
      g.ellipse(x, y, 52, 17, 0, 0, Math.PI * 2);
      g.ellipse(x + 34, y + 6, 34, 13, 0, 0, Math.PI * 2);
      g.fill();
    }
  } else if (scene === "desert") {
    g.fillStyle = "rgba(255, 235, 190, 0.5)";
    for (let i = 0; i < 26; i++) {
      const x = (rng() * LOGICAL_W + now / 40 * (0.5 + rng())) % LOGICAL_W;
      const y = LOGICAL_H * 0.45 + rng() * LOGICAL_H * 0.5 + Math.sin(now / 500 + i) * 6;
      g.fillRect(x, y, 2, 2);
    }
  } else if (scene === "hills") {
    for (let i = 0; i < 12; i++) {
      const x = (rng() * LOGICAL_W + Math.sin(now / 900 + i * 2.3) * 60 + LOGICAL_W) % LOGICAL_W;
      const y = LOGICAL_H * 0.45 + rng() * LOGICAL_H * 0.4 + Math.cos(now / 700 + i) * 14;
      g.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(now / 350 + i * 2.1));
      g.fillStyle = "#fff3b0";
      g.beginPath(); g.arc(x, y, 2, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
  } else if (scene === "town") {
    // flicker the actual windows drawn in the static layer
    const rects = windowRects.get("town") || [];
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      g.globalAlpha = 0.35 + 0.55 * Math.abs(Math.sin(now / 450 + i * 1.3));
      g.fillStyle = "#ffd97a";
      g.fillRect(r.x, r.y, r.w, r.h);
    }
    g.globalAlpha = 1;
  } else if (scene === "stable") {
    const fl = 0.75 + 0.25 * Math.sin(now / 180) * Math.sin(now / 97);
    const glow = g.createRadialGradient(LOGICAL_W / 2, LOGICAL_H - 120, 10, LOGICAL_W / 2, LOGICAL_H - 120, 240);
    glow.addColorStop(0, `rgba(255, 202, 106, ${0.4 * fl})`);
    glow.addColorStop(1, "rgba(255, 202, 106, 0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  }
}

export function drawBackdrop(g, scene, now) {
  // clear the full canvas (incl. letterbox bars) so no stale pixels from a
  // previous scene remain visible around/behind the backdrop
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.restore();
  g.drawImage(getStatic(scene), 0, 0, LOGICAL_W, LOGICAL_H);
  drawOverlay(g, scene, now || performance.now());
}
