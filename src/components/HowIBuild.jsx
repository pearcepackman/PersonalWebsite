import { useRef } from "react";
import BlackHole from "./sky/BlackHole";
import Section from "./ui/Section";
import WriteUp from "./WriteUp";
import { ArrowIcon } from "./ui/icons";

const STEPS = [
  {
    title: "Plan",
    text: "Agents research the codebase and write a detailed plan, then another one looks for holes in it.",
    icon: <><path d="M4 7h7v6H4zM19 7h7v6h-7zM7.5 13v4h15v-4M15 17v6" /><path d="M12 23h6" /></>,
  },
  {
    title: "Build",
    text: "Independent pieces get built in parallel.",
    icon: <><path d="M5 8h20M5 15h20M5 22h20" /><circle cx="10" cy="8" r="2" /><circle cx="18" cy="15" r="2" /><circle cx="13" cy="22" r="2" /></>,
  },
  {
    title: "Review",
    text: "Separate agents check the UI, database, backend, security, and architecture.",
    icon: <><circle cx="13" cy="13" r="8" /><path d="m19 19 6 6M9.5 13l2.5 2.5 4.5-5" /></>,
  },
  {
    title: "Ship",
    text: "I try the feature myself, and it merges once CI is green.",
    icon: <><path d="M15 25V7M8 13l7-7 7 7" /><path d="M6 25h18" /></>,
  },
];

export default function HowIBuild() {
  const dialog = useRef(null);
  const opener = useRef(null);

  // Starts at the top every time, with focus on the text so the arrow keys scroll it.
  const open = () => {
    dialog.current.showModal();
    const text = dialog.current.querySelector(".scroll");
    text.scrollTop = 0;
    text.focus({ preventScroll: true });
  };

  return (
    <Section id="build" title="How I Build" art={<BlackHole />}>
      <p className="intro rv">I build with AI every day, and this is my process.</p>
      <div className="flow rv">
        {STEPS.map(({ title, text, icon }) => (
          <div key={title} className="node">
            <div className="orb glass"><svg viewBox="0 0 30 30" aria-hidden="true">{icon}</svg></div>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
        {/* Last, and not a div: the CSS staggers the nodes with :nth-of-type. */}
        <span className="track" aria-hidden="true"><i /></span>
      </div>
      <div className="rule glass frost rv">
        <p>When I see the same mistake twice, I turn it into a rule that gets checked automatically.</p>
        <button ref={opener} className="pill solid" type="button" aria-haspopup="dialog" onClick={open}>
          Read the Full Write-Up <ArrowIcon />
        </button>
      </div>
      {/* Safari doesn't focus a clicked button, so it has nothing to restore focus to by itself. */}
      <WriteUp ref={dialog} onClose={() => opener.current.focus({ preventScroll: true })} />
    </Section>
  );
}
