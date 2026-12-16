import { useEffect } from "react";

const ICON_TICK = 1000 / 15;

// Page-wide motion, one shared observer per job. Called once, in App.
//
// 1. Reveal: `.rv` elements fade up the first time they scroll into view. The prerendered
//    HTML ships fully visible. Only elements that turn out to be off screen are hidden, so
//    nothing on screen ever blinks out, and if this never runs the whole page stays readable.
//    State lives in data-reveal, which React doesn't know about and so can't overwrite.
// 2. Pause: `[data-pause]` elements get data-off while off screen, which stops their
//    CSS animations.
// 3. Badge icons: animations on shapes inside an SVG can't run on the GPU, and a single one
//    makes the browser redraw at 60fps for as long as it plays. They're paused and stepped
//    by hand at 15fps instead, which cuts idle CPU several times over on slow machines.
export function usePageMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timers = new Set();

    const show = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          show.unobserve(target);
          target.dataset.reveal = "shown";
          // Dropped once finished so the element's own hover transitions take over again.
          timers.add(setTimeout(() => delete target.dataset.reveal, 1700));
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );

    const sort = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        sort.unobserve(target);
        if (isIntersecting) continue;
        target.dataset.reveal = "hidden";
        show.observe(target);
      }
    });
    document.querySelectorAll(".rv").forEach((el) => sort.observe(el));

    const pause = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-off", !isIntersecting);
      }
    });
    document.querySelectorAll("[data-pause]").forEach((el) => pause.observe(el));

    const icons = document
      .getAnimations()
      .filter((a) => a.effect.target.closest(".badge"))
      .map((animation) => ({ animation, section: animation.effect.target.closest("[data-pause]") }));
    icons.forEach(({ animation }) => animation.pause());
    const ticker = setInterval(() => {
      if (document.hidden) return;
      for (const { animation, section } of icons) {
        if (!section.hasAttribute("data-off")) animation.currentTime += ICON_TICK;
      }
    }, ICON_TICK);

    return () => {
      clearInterval(ticker);
      icons.forEach(({ animation }) => animation.play());
      show.disconnect();
      sort.disconnect();
      pause.disconnect();
      timers.forEach(clearTimeout);
      document.querySelectorAll("[data-reveal]").forEach((el) => delete el.dataset.reveal);
    };
  }, []);
}
