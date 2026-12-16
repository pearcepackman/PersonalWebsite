import { useEffect, useRef } from "react";
import { seeded, whenIdle } from "../../lib/canvas";
import { starTile } from "./art";
import HeroSky from "./HeroSky";

const rand = seeded(41);
const DOTS = Array.from({ length: 16 }, () => {
  const z = rand();
  const size = z > 0.94 ? "2.6px" : z > 0.75 ? "1.8px" : "1.1px";
  return {
    width: size,
    height: size,
    left: `${(rand() * 100).toFixed(2)}%`,
    top: `${(12 + rand() * 88).toFixed(2)}%`,
    opacity: (0.15 + rand() * 0.55).toFixed(2),
    animationDelay: `${(rand() * 4).toFixed(2)}s`,
  };
});

export default function Sky() {
  const starsRef = useRef(null);

  useEffect(() => {
    const stars = starsRef.current;
    let urls = [];
    let gone = false;

    const cancel = whenIdle(async () => {
      // Two tiles of unrelated sizes, so the repeat is never visible.
      const blobs = await Promise.all([starTile(701, 95, 3), starTile(1103, 170, 8)]);
      if (gone) return;
      urls = blobs.filter(Boolean).map((blob) => URL.createObjectURL(blob));
      stars.style.backgroundImage = urls.map((url) => `url("${url}")`).join(",");
    });

    return () => {
      gone = true;
      cancel();
      stars.style.backgroundImage = "";
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  return (
    <div className="sky" id="sky" aria-hidden="true">
      <div className="stars" ref={starsRef} />
      <div className="neb" style={{ top: "17%" }} />
      <div className="neb" style={{ top: "38%", transform: "rotate(12deg)" }} />
      <div className="neb" style={{ top: "58%" }} />
      <div className="neb" style={{ top: "78%", transform: "rotate(10deg)" }} />
      {DOTS.map((style, i) => (
        <i key={i} className="dot tw" data-pause="" style={style} />
      ))}
      <HeroSky />
      <div className="limb" />
    </div>
  );
}
