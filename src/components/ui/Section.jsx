import { HEADS } from "./icons";

// `art` is an optional space detail that sits behind the content. data-pause stops every
// animation inside the section while it's off screen.
export default function Section({ id, title, art, children }) {
  return (
    <section id={id} className="section" data-pause="" aria-labelledby={`${id}-title`}>
      {art}
      <div className="head rv">
        {HEADS[id]}
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {children}
    </section>
  );
}
