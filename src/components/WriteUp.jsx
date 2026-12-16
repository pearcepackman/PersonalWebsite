import { useRef } from "react";
import { CloseIcon } from "./ui/icons";

export default function WriteUp({ ref, onClose }) {
  // A text selection dragged out of the sheet also ends in a click on the backdrop,
  // so the press has to have started there too.
  const pressedBackdrop = useRef(false);

  return (
    <dialog
      ref={ref}
      className="writeup"
      aria-labelledby="writeup-title"
      onClose={onClose}
      onPointerDown={(e) => { pressedBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (pressedBackdrop.current && e.target === e.currentTarget) e.currentTarget.close(); }}
    >
      <div className="sheet glass">
        <div className="ptop">
          <h2 id="writeup-title">How I Build With AI</h2>
          <button className="x" type="button" aria-label="Close" onClick={(e) => e.currentTarget.closest("dialog").close()}>
            <CloseIcon />
          </button>
        </div>
        <div className="scroll">
          <p>The longer version of that loop.</p>

          <h3>The Problem</h3>
          <p>AI makes a small team fast, and it’s easy to get sloppy: duplicate helpers nobody knows exist, one-off styles everywhere, and features that ship with an Add button but no way to edit or delete. The agents aren’t bad at code. They just don’t have the context, and nothing is checking their work.</p>

          <h3>Plan Before Any Code Exists</h3>
          <p>Two agents research the codebase separately so the plan builds on what’s already there. Then a reviewer agent’s only job is to break the plan. Every plan answers the same questions for each thing a feature creates: can you create it, view it, edit it, and delete it, and what does it look like when it’s empty?</p>

          <h3>Enforce It With Tools</h3>
          <p>A rule in a prompt is a suggestion. Hooks run typechecks and related tests before an agent can finish, and block risky things like running migrations against a shared database or force-pushing.</p>

          <h3>Review Like a Team</h3>
          <p>Separate reviewers each check one thing: correctness against the plan, security, the database, the frontend at phone and desktop sizes, and the project’s own rules. Anything they flag that doesn’t point at real code gets thrown out.</p>

          <h3>Turn Mistakes Into Rules</h3>
          <ul>
            <li>Every branch gets its own database, so unmerged migrations can’t break anyone else’s work.</li>
            <li>Nothing merges until every check is green, even with auto-merge on.</li>
            <li>Quick checks run on every commit and the full suite runs once at merge. If tests take too long, people skip them.</li>
          </ul>

          <h3>What I Haven’t Figured Out Yet</h3>
          <p>I haven’t measured the impact yet. Reviews feel faster and bugs get caught earlier, but I can’t show you numbers until I track them.</p>
        </div>
      </div>
    </dialog>
  );
}
