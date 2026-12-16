import { useEffect, useRef } from "react";
import { prefersStill, seeded } from "../../lib/canvas";
import { centered, disc } from "./art";

const TAU = Math.PI * 2;
// Everything here drifts a few pixels a second, so 20fps looks the same as 60 for a third of the work.
const FRAME_MS = 1000 / 20;

// The intro: stars fade in while each planet laps the sun once, drawing its orbit behind it.
// Plays on every page load, at full frame rate. The page text never waits for it.
const LAP = 1.7;
const LAP_STAGGER = 0.08;
const INTRO = LAP + LAP_STAGGER * 7;

// The solar system is laid out in a 1600x1000 space that scales to cover the canvas.
const VIEW_W = 1600;
const VIEW_H = 1000;
const SUN_X = 1380;
const SUN_Y = 860;
const TILT = (-14 * Math.PI) / 180;
const FLATTEN = 0.3;
const GLOW_RADIUS = 90;

// longitude: mean longitude at J2000 in degrees. daily: degrees moved per day.
const PLANETS = [
  { orbit: 120, size: 2.6, color: "#b8b3ab", years: 0.24, longitude: 252.25, daily: 4.09233 },
  { orbit: 175, size: 4, color: "#e3c98f", years: 0.62, longitude: 181.98, daily: 1.60213 },
  { orbit: 235, size: 4.4, color: "#6fa3e6", years: 1, longitude: 100.46, daily: 0.985647 },
  { orbit: 295, size: 3.4, color: "#d9775a", years: 1.88, longitude: 355.45, daily: 0.524021 },
  { orbit: 430, size: 10, color: "#d6b48d", years: 11.9, longitude: 34.4, daily: 0.0830853 },
  { orbit: 560, size: 8.5, color: "#e6d29b", years: 29.5, longitude: 49.94, daily: 0.0334441, ring: true },
  { orbit: 690, size: 6.5, color: "#9fd6de", years: 84, longitude: 313.23, daily: 0.0117283 },
  { orbit: 820, size: 6.3, color: "#6f8ff0", years: 165, longitude: 304.88, daily: 0.00598103 },
];

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const easeOut = (n, power = 3) => 1 - (1 - clamp01(n)) ** power;

// Spread evenly over a disc. Distance is a fraction of the disc's radius.
const rand = seeded(210);
const STARS = Array.from({ length: 210 }, () => ({
  distance: Math.sqrt(rand()),
  angle: rand() * TAU,
  radius: rand() > 0.9 ? 1.1 : 0.6,
  alpha: 0.2 + rand() * 0.7,
}));

function makeGlow(scale) {
  const radius = Math.ceil(GLOW_RADIUS * scale);
  const canvas = document.createElement("canvas");
  const ctx = centered(canvas, radius * 2);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, "#fff6dc");
  gradient.addColorStop(0.2, "rgba(255,207,122,.8)");
  gradient.addColorStop(0.5, "rgba(255,207,122,.2)");
  gradient.addColorStop(1, "rgba(255,207,122,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  return canvas;
}

// intro is seconds since the intro began. At INTRO or later everything is in place.
function drawStars(ctx, { width, height, reach }, seconds, intro) {
  const turn = (seconds / 900) * TAU;
  ctx.fillStyle = "rgba(255,255,255,.85)";
  for (const star of STARS) {
    const angle = star.angle + turn;
    const x = width * 0.88 + Math.cos(angle) * star.distance * reach;
    const y = height * 0.86 + Math.sin(angle) * star.distance * reach;
    if (x < -2 || y < -2 || x > width + 2 || y > height + 2) continue;
    // Brighter stars come out first.
    ctx.globalAlpha = star.alpha * easeOut((intro - (1 - star.alpha)) / 0.9);
    disc(ctx, x, y, star.radius);
  }
  ctx.globalAlpha = 1;
}

function drawSystem(ctx, { width, height, scale, glow }, phases, seconds, intro) {
  ctx.save();
  ctx.translate((width - VIEW_W * scale) / 2, (height - VIEW_H * scale) / 2);
  ctx.scale(scale, scale);
  ctx.translate(SUN_X, SUN_Y);
  ctx.rotate(TILT);

  ctx.lineWidth = 1;
  const placed = PLANETS.map(({ orbit, years }, i) => {
    const progress = clamp01((intro - i * LAP_STAGGER) / LAP);
    const lap = easeOut(progress, 2);
    const end = phases[i] - seconds / (22 * Math.sqrt(years));
    const angle = end + TAU * (1 - lap);
    if (lap > 0) {
      // Lines glow while they draw, then settle.
      ctx.strokeStyle = `rgba(179,188,255,${0.12 + 0.43 * (1 - progress)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, orbit, orbit * FLATTEN, 0, angle, end + TAU);
      ctx.stroke();
    }
    return { angle, alpha: clamp01(lap * 4) };
  });

  const sun = easeOut(intro / 0.9);
  ctx.globalAlpha = 0.55 * sun;
  ctx.drawImage(glow, -GLOW_RADIUS, -GLOW_RADIUS, GLOW_RADIUS * 2, GLOW_RADIUS * 2);
  ctx.globalAlpha = sun;
  ctx.fillStyle = "#fff1c9";
  disc(ctx, 0, 0, 16);

  PLANETS.forEach(({ orbit, size, color, ring }, i) => {
    const { angle, alpha } = placed[i];
    const x = orbit * Math.cos(angle);
    const y = orbit * FLATTEN * Math.sin(angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    disc(ctx, x, y, size);
    if (!ring) return;
    ctx.globalAlpha = 0.8 * alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(x, y, size * 2, size * 0.55, 0, 0, TAU);
    ctx.stroke();
  });
  ctx.restore();
}

export default function HeroSky() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = prefersStill();

    // Planets start where they really are today.
    const days = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 864e5;
    const phases = PLANETS.map(
      ({ longitude, daily }) => (-((longitude + daily * days) % 360) * Math.PI) / 180
    );

    let view = null;
    let onScreen = false;
    let frame = 0;
    let last = 0;
    let seconds = 0;
    let intro = still ? INTRO : 0;
    // The intro brings its own fade.
    if (intro < INTRO) canvas.style.transition = "none";

    const draw = () => {
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.clearRect(0, 0, view.width, view.height);
      drawStars(ctx, view, seconds, intro);
      drawSystem(ctx, view, phases, seconds, intro);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const passed = now - last;
      // The slack stops a 60Hz screen from slipping to every fourth frame.
      if (intro >= INTRO && passed < FRAME_MS - 3) return;
      last = now;
      seconds += passed / 1000;
      // Capped, so a long stall during page load can't skip it.
      if (intro < INTRO) intro += Math.min(passed / 1000, 0.05);
      draw();
    };

    const update = () => {
      const shouldRun = !still && view !== null && onScreen && !document.hidden;
      if (shouldRun && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const resize = new ResizeObserver(() => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const scale = Math.max(width / VIEW_W, height / VIEW_H);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      view = {
        width,
        height,
        dpr,
        scale,
        reach: Math.max(window.innerWidth, window.innerHeight) * 1.5,
        glow: makeGlow(scale * dpr),
      };
      draw();
      canvas.style.opacity = "1";
      update();
    });
    resize.observe(canvas);

    const visible = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    });
    visible.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className="space" data-pause="">
      <div className="neb" style={{ top: "-8rem", opacity: 0.9 }} />
      <canvas ref={canvasRef} style={{ opacity: 0, transition: "opacity 1.2s ease" }} />
      <span className="shoot" />
    </div>
  );
}
