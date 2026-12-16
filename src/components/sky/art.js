import { seeded } from "../../lib/canvas";

export function disc(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

// Sizes a square canvas and returns its context with the origin in the middle.
// Setting the width also wipes it, so drawing twice never doubles up.
export function centered(canvas, size) {
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.translate(size / 2, size / 2);
  return ctx;
}

const STAR_COLORS = ["255,255,255", "196,208,255", "255,232,205"];

// Resolves to a PNG blob of a repeating star field, or null if the browser can't make one.
export function starTile(size, count, seed) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = seeded(seed);
  for (let i = 0; i < count; i++) {
    const m = rand();
    const radius = m > 0.985 ? 1.4 : m > 0.88 ? 1 : 0.6;
    const alpha = 0.16 + rand() * 0.5;
    const x = rand() * (size - 8) + 4;
    const y = rand() * (size - 8) + 4;
    ctx.fillStyle = `rgba(${STAR_COLORS[Math.floor(rand() * 3)]},${alpha})`;
    disc(ctx, x, y, radius);
  }
  return new Promise((resolve) => canvas.toBlob(resolve));
}
