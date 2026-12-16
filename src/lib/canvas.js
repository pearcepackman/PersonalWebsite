// Seeded random, so every visitor gets the same sky.
export function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Runs decorative work when the browser has nothing better to do. Returns a cancel function.
// Safari has no requestIdleCallback, hence the timeout.
export function whenIdle(fn) {
  if ("requestIdleCallback" in window) {
    const id = requestIdleCallback(fn, { timeout: 1500 });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(fn, 400);
  return () => clearTimeout(id);
}

export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
