import { LOGICAL_W, LOGICAL_H } from "./data.js";

export const view = { dpr: 1, scale: 1, offsetX: 0, offsetY: 0 };

export function applyView(g) {
  g.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  g.translate(view.offsetX, view.offsetY);
  g.scale(view.scale, view.scale);
}

export function computeView(innerW, innerH) {
  view.dpr = Math.min(window.devicePixelRatio || 1, 2);
  view.scale = Math.min(innerW / LOGICAL_W, innerH / LOGICAL_H);
  view.offsetX = (innerW - LOGICAL_W * view.scale) / 2;
  view.offsetY = (innerH - LOGICAL_H * view.scale) / 2;
}
