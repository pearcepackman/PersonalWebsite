import { useEffect, useRef } from "react";
import { seeded, whenIdle } from "../../lib/canvas";
import { centered, disc } from "./art";

const SIZE = 900;
const RADIUS = 430;

function drawGlow(ctx, radius, color, alpha) {
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, `rgba(${color},${alpha})`);
  gradient.addColorStop(0.35, `rgba(${color},${alpha * 0.32})`);
  gradient.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
}

// Drawn face-on. CSS tilts and turns it.
function drawGalaxy(canvas) {
  const ctx = centered(canvas, SIZE);
  const rand = seeded(5);
  const scatter = () => (rand() + rand() + rand() - 1.5) / 1.5;
  ctx.globalCompositeOperation = "lighter";
  drawGlow(ctx, RADIUS, "150,165,255", 0.16);
  drawGlow(ctx, RADIUS * 0.24, "255,226,190", 0.5);

  for (let i = 0; i < 4600; i++) {
    const f = Math.pow(rand(), 0.75);
    const arm = (i % 2) * Math.PI;
    const angle = arm + Math.log(1 + f * 7) * 2.4 + scatter() * (0.75 - 0.3 * f);
    const m = rand();
    const color =
      f < 0.22 ? "255,228,196" : m > 0.9 ? "240,190,220" : m > 0.45 ? "150,165,255" : "214,222,255";
    ctx.fillStyle = `rgba(${color},${((1 - f) * 0.5 + 0.08) * 0.8 * (0.4 + rand() * 0.6)})`;
    const x = Math.cos(angle) * f * RADIUS + scatter() * 17;
    const y = Math.sin(angle) * f * RADIUS + scatter() * 17;
    disc(ctx, x, y, m > 0.985 ? 2.2 : m > 0.8 ? 1.5 : 1);
  }
}

export default function Galaxy() {
  const canvasRef = useRef(null);

  useEffect(() => whenIdle(() => drawGalaxy(canvasRef.current)), []);

  return (
    <div className="art gal" data-pause="" aria-hidden="true">
      <div className="flat">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
