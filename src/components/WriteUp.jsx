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
        <div className="scroll" tabIndex={0} role="region" aria-labelledby="writeup-title">
          <h3>Where I Started</h3>
          <p>When I first started building with AI, I loved how fast it was, but the code got messy quickly. I’d end up with duplicate helper functions, pages that each had their own styling, and features where you could add something but not edit or delete it. Most of that came down to the AI not knowing what was already in the project, and I didn’t have a good way to catch it. So I started building a process around it.</p>

          <h3>Planning Comes First</h3>
          <p>Now a lot of the work happens before any code gets written. I have agents research the codebase and put together a detailed plan that looks at the feature from every perspective: what’s in scope, how long it should take, how it fits with what we already have, which parts of the UI we can reuse, what changes in the database, and whether there are any security concerns. Then another agent goes through the plan looking for holes, since problems are much easier to fix there than after everything is built. The plan is where I spend most of my own time, because if it’s right, the rest usually goes smoothly.</p>

          <h3>Using Different Agents</h3>
          <p>I’ve had better results splitting the work up than asking one agent to do everything. I use separate agents for UI/UX, database, backend, security, and architecture, and each one looks at the feature from its own angle. If one of them flags a problem, it has to point to the actual code, which saves me from chasing issues that aren’t there.</p>

          <h3>Learning From Mistakes</h3>
          <p>When I see the same mistake twice, I try to turn it into a rule that gets checked automatically. Type checks and tests run before an agent can finish, risky commands like force-pushing are blocked, and nothing merges until all the checks pass and I’ve tried the feature myself. Every branch also gets its own database, so I can try out a change without breaking anyone else’s work.</p>

          <h3>Where I’m At Now</h3>
          <p>I’m still adjusting this as I learn what works. It takes more setup than just asking for a feature, but it lets me move quickly and still feel good about what I’m shipping.</p>
        </div>
      </div>
    </dialog>
  );
}
