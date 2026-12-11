import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "icons");
fs.mkdirSync(outDir, { recursive: true });

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function pngPalette(w, h, idx, pal) {
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w + 1)] = 0;
    idx.copy(raw, y * (w + 1) + 1, y * w, (y + 1) * w);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 3;
  const plte = Buffer.concat(pal.map((c) => Buffer.from(c)));
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("PLTE", plte),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function starPolygon(cx, cy, outerR, innerR, rot) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / 5;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

function pointInPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const BG = [];
for (let i = 0; i < 24; i++) {
  const t = i / 23;
  BG.push([Math.round(11 + 16 * t), Math.round(16 + 19 * t), Math.round(48 + 32 * t)]);
}
const GOLD = [245, 197, 66];
const CREAM = [255, 248, 216];
const PALETTE = [...BG, GOLD, CREAM];

function nearest(r, g, b) {
  let bi = 0, bd = Infinity;
  for (let i = 0; i < PALETTE.length; i++) {
    const d = (PALETTE[i][0] - r) ** 2 + (PALETTE[i][1] - g) ** 2 + (PALETTE[i][2] - b) ** 2;
    if (d < bd) { bd = d; bi = i; }
  }
  return bi;
}

function makeIcon(size, starScale) {
  const idx = Buffer.alloc(size * size);
  const cx = size / 2, cy = size / 2;
  const star = starPolygon(cx, cy, size * 0.30 * starScale, size * 0.125 * starScale, -Math.PI / 2);
  const dots = [[0.16, 0.18], [0.29, 0.12], [0.82, 0.16], [0.9, 0.31], [0.12, 0.39], [0.74, 0.84], [0.22, 0.82], [0.86, 0.7]];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const t = y / size;
      let r = Math.round(11 + 16 * t), g = Math.round(16 + 19 * t), b = Math.round(48 + 32 * t);
      for (const [fx, fy] of dots) {
        const dx = x - fx * size, dy = y - fy * size * 0.9;
        if (dx * dx + dy * dy < (size * 0.007) ** 2) { r = 255; g = 248; b = 216; }
      }
      if (pointInPolygon(x, y, star)) { r = 245; g = 197; b = 66; }
      idx[y * size + x] = nearest(r, g, b);
    }
  }
  return pngPalette(size, size, idx, PALETTE);
}

fs.writeFileSync(path.join(outDir, "icon-192.png"), makeIcon(192, 1.0));
fs.writeFileSync(path.join(outDir, "icon-512.png"), makeIcon(512, 1.0));
fs.writeFileSync(path.join(outDir, "icon-512-maskable.png"), makeIcon(512, 0.62));
fs.writeFileSync(path.join(outDir, "apple-touch-icon.png"), makeIcon(180, 1.0));
console.log("Icons written to", outDir);
