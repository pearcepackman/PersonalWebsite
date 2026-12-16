// All icons are decorative. Put the accessible name on the link or button around them.

const line = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const ArrowIcon = () => <svg {...line} className="arr"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const GoIcon = () => <svg {...line} className="go"><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const FlipIcon = () => <svg {...line}><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" /></svg>;
export const CloseIcon = () => <svg {...line}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const MenuIcon = () => <svg {...line}><path d="M4 8h16M4 16h16" /></svg>;
export const CopyIcon = () => <svg {...line}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h9" /></svg>;
export const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h2.9v1.7c.4-.8 1.4-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.4V21h-3v-6c0-1.4 0-3.2-2-3.2s-2.4 1.5-2.4 3.1V21H9z" />
  </svg>
);

// Looping badge icons. Motion comes from the matching class in index.css.
const badge = { viewBox: "0 0 24 24", "aria-hidden": true };
export const BADGES = {
  layers: <svg {...badge} className="layers"><path d="M12 3 3 8l9 5 9-5-9-5z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 5 9-5" /></svg>,
  waves: <svg {...badge} className="waves"><circle cx="12" cy="17" r="2" /><path d="M8.5 13.5a5 5 0 0 1 7 0" /><path d="M5.5 10.5a9 9 0 0 1 13 0" /><path d="M2.5 7.5a13 13 0 0 1 19 0" /></svg>,
  trophy: <svg {...badge} className="trophy"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /><path className="spark" d="M18 1.5v5M15.5 4h5" strokeWidth="1.4" /></svg>,
  orbit: <svg {...badge} className="orbitmini"><circle cx="12" cy="12" r="3.5" /><circle cx="12" cy="12" r="9" strokeDasharray="1.5 3" opacity=".5" /><g className="p"><circle cx="21" cy="12" r="1.8" fill="var(--acc)" stroke="none" /></g></svg>,
  bars: <svg {...badge} className="bars"><rect x="4" y="11" width="3" height="9" rx="1" /><rect x="10.5" y="6" width="3" height="14" rx="1" /><rect x="17" y="9" width="3" height="11" rx="1" /></svg>,
  ping: <svg {...badge} className="ping"><circle cx="12" cy="12" r="2.5" fill="var(--acc)" stroke="none" /><circle className="r" cx="12" cy="12" r="8" /></svg>,
  code: <svg {...badge} className="blink"><path d="m8 8-4 4 4 4M16 8l4 4-4 4" /><path className="cur" d="M11 16h3" /></svg>,
  gear: <svg {...badge}><g className="gear"><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></g></svg>,
  spark: <svg {...badge} className="trophy"><path d="M12 4l1.8 4.6L18.5 10l-4.7 1.6L12 16l-1.8-4.4L5.5 10l4.7-1.4z" /><path className="spark" d="M18 1.5v5M15.5 4h5" strokeWidth="1.4" /></svg>,
  lock: <svg {...badge}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  terminal: <svg {...badge} className="blink"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m7 10 3 2-3 2" /><path className="cur" d="M12 15h4" /></svg>,
};

// Section heading icons. --len is each stroke's length, used to draw it in on reveal.
const len = (n) => ({ style: { "--len": n } });
const head = { viewBox: "0 0 34 34", className: "draw", "aria-hidden": true };
export const HEADS = {
  work: <svg {...head}><rect {...len(90)} x="5" y="11" width="24" height="17" rx="3" /><path {...len(40)} d="M12 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M5 18h24" /></svg>,
  projects: <svg {...head}><rect {...len(100)} x="4" y="7" width="26" height="20" rx="3" /><path {...len(20)} d="m12 14-3 3 3 3M22 14l3 3-3 3" /><path {...len(12)} d="m18.5 13-3 8" /></svg>,
  build: <svg {...head}><circle {...len(60)} cx="17" cy="17" r="9" /><path {...len(70)} d="M17 3v4M17 27v4M3 17h4M27 17h4M7 7l3 3M24 24l3 3M27 7l-3 3M10 24l-3 3" /></svg>,
  toolbox: <svg {...head}><path {...len(110)} d="M20 6a6 6 0 0 0-7.6 7.6L5 21l4 4 7.4-7.4A6 6 0 0 0 24 10l-3.5 3.5-3-3L21 7" /></svg>,
  education: <svg {...head}><path {...len(80)} d="M3 13 17 7l14 6-14 6z" /><path {...len(60)} d="M9 16v6c0 2 4 4 8 4s8-2 8-4v-6M31 13v8" /></svg>,
  about: <svg {...head}><circle {...len(40)} cx="17" cy="12" r="5" /><path {...len(40)} d="M7 28c1.5-5 5.5-8 10-8s8.500 3 10 8" /></svg>,
};
