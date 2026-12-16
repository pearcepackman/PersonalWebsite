import { useEffect, useRef } from "react";
import { seeded, whenIdle } from "../../lib/canvas";
import { centered, disc } from "./art";

const SIZE = 900;
const HOLE = 96;

const tone = (f) => (f < 0.25 ? "255,240,216" : f < 0.6 ? "255,198,138" : "206,150,190");

function streak(ctx, radius, from, length) {
  ctx.beginPath();
  ctx.arc(0, 0, radius, from, from + length);
  ctx.stroke();
}

function drawDisk(canvas) {
  const ctx = centered(canvas, SIZE);
  const rand = seeded(77);
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 1500; i++) {
    const f = Math.pow(rand(), 1.5);
    const angle = rand() * 7;
    ctx.strokeStyle = `rgba(${tone(f)},${(1 - f) * (1 - f) * (0.1 + rand() * 0.3) + 0.015})`;
    ctx.lineWidth = 1.2 + rand() * 2.6;
    streak(ctx, HOLE * (1.5 + f * 3), angle, 0.1 + rand() * 0.55);
  }
  ctx.strokeStyle = "rgba(255,232,200,.5)";
  for (let i = 0; i < 16; i++) {
    const angle = rand() * 7;
    ctx.lineWidth = 3 + rand() * 4;
    streak(ctx, HOLE * (1.6 + rand() * 1.5), angle, 0.12 + rand() * 0.3);
  }
}

function drawCore(canvas) {
  const ctx = centered(canvas, SIZE);
  const rand = seeded(12);
  const glow = ctx.createRadialGradient(0, 0, HOLE, 0, 0, HOLE * 4);
  glow.addColorStop(0, "rgba(255,190,130,.06)");
  glow.addColorStop(0.35, "rgba(120,100,230,.045)");
  glow.addColorStop(1, "rgba(120,100,230,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(-SIZE / 2, -SIZE / 2, SIZE, SIZE);

  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 480; i++) {
    const f = Math.pow(rand(), 1.7);
    const angle = rand() * 7;
    const strength = Math.sin(angle) < 0 ? 1 : 0.35;
    ctx.strokeStyle = `rgba(${tone(f)},${(1 - f) * 0.1 * strength})`;
    ctx.lineWidth = 0.8 + rand() * 1.3;
    streak(ctx, HOLE * (1.1 + f * 0.7), angle, 0.2 + rand() * 0.6);
  }

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#000002";
  disc(ctx, 0, 0, HOLE * 1.05);
  ctx.strokeStyle = "rgba(255,236,208,.36)";
  ctx.lineWidth = 1.6;
  streak(ctx, HOLE * 1.07, 0, Math.PI * 2);
}

// The same disk is drawn twice and clipped, so the hole sits between its far and near halves.
export default function BlackHole() {
  const farRef = useRef(null);
  const coreRef = useRef(null);
  const nearRef = useRef(null);

  useEffect(
    () =>
      whenIdle(() => {
        drawDisk(farRef.current);
        centered(nearRef.current, SIZE).drawImage(farRef.current, -SIZE / 2, -SIZE / 2);
        drawCore(coreRef.current);
      }),
    []
  );

  return (
    <div className="art hole" data-pause="" aria-hidden="true">
      <div className="half up">
        <div className="flat">
          <canvas ref={farRef} />
        </div>
      </div>
      <canvas ref={coreRef} />
      <div className="half down">
        <div className="flat">
          <canvas ref={nearRef} />
        </div>
      </div>
    </div>
  );
}
