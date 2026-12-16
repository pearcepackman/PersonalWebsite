import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "./ui/icons";

const LINKS = [
  ["#work", "Work"],
  ["#projects", "Projects"],
  ["#build", "How I Build"],
  ["#toolbox", "Toolbox"],
  ["#education", "Education"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

export default function Nav() {
  const [slim, setSlim] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const button = useRef(null);

  // Two thresholds, so the bar can't flicker when the scroll position rests on one.
  useEffect(() => {
    const onScroll = () => setSlim((was) => (was ? scrollY >= 80 : scrollY > 140));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!nav.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    const desktop = matchMedia("(min-width: 901px)");
    const onDesktop = () => setOpen(false);
    desktop.addEventListener("change", onDesktop);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Tabbing past the last link would otherwise leave focus on something behind the menu.
  const onBlur = (e) => {
    if (e.relatedTarget && !nav.current.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <nav ref={nav} id="nav" className={slim ? "nav slim" : "nav"} aria-label="Main" data-pause="" onBlur={onBlur}>
      <div className="bar glass frost">
        <a className="me" href="#top" onClick={() => setOpen(false)}>
          <span className="mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="4" />
              <circle cx="12" cy="12" r="9.5" strokeDasharray="2 3" opacity=".5" />
            </svg>
            <i className="moon" />
          </span>
          Pearce Packman
        </a>
        <div className="links">
          {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <button
          ref={button}
          type="button"
          className="menu-btn"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((was) => !was)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <div id="nav-menu" className="menu glass" data-open={open} inert={!open}>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
