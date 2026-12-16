import { prefersStill } from "../../lib/canvas";

function meteorShower() {
  const sky = document.getElementById("sky");
  if (!sky || prefersStill()) return;
  for (let i = 0; i < 18; i++) {
    const meteor = document.createElement("i");
    const distance = window.innerWidth * 0.35 + Math.random() * 260;
    meteor.className = "meteor";
    Object.assign(meteor.style, {
      width: `${90 + Math.random() * 130}px`,
      left: `${Math.random() * 95 - 15}%`,
      top: `${Math.random() * 60 - 5}%`,
      rotate: "24deg",
    });
    sky.append(meteor);
    const remove = () => meteor.remove();
    meteor
      .animate(
        [
          { opacity: 0, transform: "none" },
          { opacity: 0.9, offset: 0.2 },
          { opacity: 0, transform: `translateX(${distance}px)` },
        ],
        { duration: 900 + Math.random() * 700, delay: Math.random() * 1900, easing: "ease-in" }
      )
      .finished.then(remove, remove);
  }
}

function SolarPanel({ y }) {
  return (
    <g transform={`translate(52 ${y})`}>
      <rect width="30" height="27" rx=".8" fill="url(#hubble-panel)" />
      <path d="M5 0v27M10 0v27M20 0v27M25 0v27" stroke="#0d1538" strokeWidth=".7" />
      <path d="M0 4.5h30M0 9h30M0 13.5h30M0 18h30M0 22.5h30" stroke="#8fa6ea" strokeWidth=".35" opacity=".7" />
      <path d="M0 27 18 0h8L8 27z" fill="#cfdcff" opacity=".2" />
      <rect width="30" height="27" rx=".8" fill="none" stroke="#d8b56c" strokeWidth="1.1" />
      <path d="M15 0v27" stroke="#e6cf96" strokeWidth="1.5" />
    </g>
  );
}

export default function Hubble() {
  return (
    <button
      type="button"
      className="hubble"
      aria-label="Hubble Space Telescope"
      onClick={meteorShower}
    >
      <span className="tumble"><svg viewBox="0 0 130 92" aria-hidden="true">
        <defs>
          <linearGradient id="hubble-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8d93ad" />
            <stop offset=".16" stopColor="#f4f5fb" />
            <stop offset=".34" stopColor="#ffffff" />
            <stop offset=".56" stopColor="#b4b9cf" />
            <stop offset=".82" stopColor="#585e7c" />
            <stop offset="1" stopColor="#7f8cc4" />
          </linearGradient>
          <linearGradient id="hubble-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6f8ee0" />
            <stop offset=".5" stopColor="#34489a" />
            <stop offset="1" stopColor="#1a2560" />
          </linearGradient>
          <linearGradient id="hubble-door" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#8a90ab" />
          </linearGradient>
        </defs>

        <SolarPanel y={1} />
        <SolarPanel y={64} />
        <path d="M67 28v36" stroke="#c4c8da" strokeWidth="2.4" />

        {/* Aperture door */}
        <path d="M101 33 114 12l5 2.5L106 36z" fill="url(#hubble-door)" />
        <path d="M101 33 114 12" stroke="#fff" strokeWidth=".8" />

        {/* Body */}
        <path d="M22 31q-7 15 0 30z" fill="#596080" />
        <rect x="21" y="29" width="27" height="34" rx="2.5" fill="url(#hubble-body)" />
        <rect x="47" y="33" width="55" height="26" rx="1.2" fill="url(#hubble-body)" />
        <path d="M30 29v34M39 29v34" stroke="#4c5270" strokeWidth=".8" opacity=".75" />
        <path d="M58 33v26M76 33v26M90 33v26" stroke="#4c5270" strokeWidth=".7" opacity=".6" />
        <rect x="46" y="32" width="2.6" height="28" rx="1" fill="#d8b56c" />
        <path d="M23 35h23M49 38h27M78 38h22" stroke="#fff" strokeWidth="1" opacity=".75" />
        <path d="M32 47h5v6h-5zM41 46h4v8h-4z" fill="#3b4162" opacity=".55" />
        <path d="M61 52h12M80 52h8" stroke="#e8c777" strokeWidth="1.1" />

        {/* Aperture */}
        <ellipse cx="102" cy="46" rx="3.6" ry="13" fill="#d5d8e6" />
        <ellipse cx="102.4" cy="46" rx="2.5" ry="11" fill="#0b0d22" />
        <path d="M101.5 39q2.4 4 1.6 11" stroke="#6f86e6" strokeWidth=".9" fill="none" />
      </svg></span>
    </button>
  );
}
