import { useEffect, useRef } from "react";
import headshot from "../assets/headshot.webp";
import Hubble from "./sky/Hubble";
import Logo from "./ui/Logo";
import { ArrowIcon, LinkedInIcon } from "./ui/icons";

export default function Hero() {
  const frame = useRef(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return undefined;
    const el = frame.current;
    const tilt = (x, y) => {
      el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => tilt(0, 0);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    // Pauses Hubble once the whole hero is off screen. Watching Hubble itself would strand it
    // whenever it drifted past the edge.
    <div data-pause="">
      <Hubble />
      <header className="hero" id="hero">
        <div>
          <h1>Pearce<br />Packman</h1>
          <p className="lede">
            Software engineer at Occams Group, where I built the recruiting platform our team uses. CS at UMBC, graduating December 2026.
          </p>
          <div className="cta">
            <a className="pill solid" href="/websiteResume.pdf" target="_blank" rel="noopener">Resume <ArrowIcon /></a>
            <a className="pill glass" href="https://github.com/pearcepackman" target="_blank" rel="noopener"><Logo name="github" />GitHub</a>
            <a className="pill glass" href="https://www.linkedin.com/in/pearce-packman/" target="_blank" rel="noopener"><LinkedInIcon />LinkedIn</a>
          </div>
        </div>
        <div ref={frame} className="frame glass frost">
          <div className="shot">
            <img src={headshot} alt="Headshot of Pearce Packman, smiling, in a white polo" width="800" height="1000" fetchPriority="high" />
          </div>
        </div>
      </header>
    </div>
  );
}
