import { Fragment, useEffect, useRef, useState } from "react";
import garage from "../assets/garage.webp";
import poster from "../assets/poster.webp";
import snow from "../assets/snow.webp";
import Galaxy from "./sky/Galaxy";
import Section from "./ui/Section";
import { FlipIcon } from "./ui/icons";

const TILES = [
  {
    title: "Before the Code",
    src: garage,
    alt: "Pearce on a roof next to solar panels",
    story: [
      ["Mechanic", "Honestly I just wanted to know how cars actually worked so I could fix my own someday. Skipped college right out of high school and became a mechanic for about a year instead. Nothing glamorous, mostly oil changes and brake jobs, but I learned a ton just from being under the hood every day."],
      ["Solar and Construction", "After that I got into solar. Ran wire, installed panels, spent a lot of time on roofs and job sites, even traveled for some of it. Solid experience, I just figured out pretty quick it wasn’t going to be my long term thing."],
    ],
  },
  {
    title: "Where I’m At Now",
    src: poster,
    alt: "Pearce next to his indoor navigation research poster, holding a beacon",
    story: [
      ["Shipping Software", "Building production software at Occams Group, and finishing my CS degree at UMBC this December."],
      ["DAMS Lab", "Researching privacy-preserving indoor navigation and building an IoT course launching in 2027."],
    ],
  },
  {
    title: "Off the Clock",
    src: snow,
    alt: "Pearce snowboarding, giving a thumbs up",
    story: [
      ["Snowboarding", "Genuinely one of my favorite things to do, and a good excuse to get outside and off a screen for a few hours."],
      ["Also Into", "I’ve been going to the gym for about 6 years now. Outside of that I like building PCs, gaming, playing guitar, and messing around with my cars whenever I get the free time."],
    ],
  },
];

function Tile({ title, src, alt, story }) {
  const [flipped, setFlipped] = useState(false);
  const openButton = useRef(null);
  const closeButton = useRef(null);
  const moveFocus = useRef(false);

  const flip = (next) => {
    moveFocus.current = true;
    setFlipped(next);
  };

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (flipped ? closeButton : openButton).current.focus({ preventScroll: true });
  }, [flipped]);

  // Covers the close button too, since its clicks bubble up to here.
  const onBackClick = (e) => {
    if (closeButton.current.contains(e.target) || getSelection().isCollapsed) flip(false);
  };

  return (
    <div className="rv">
      <div className="tile" data-flipped={flipped}>
        <div className="inner">
          <div className="face front glass" inert={flipped}>
            <div className="shot"><img src={src} alt={alt} loading="lazy" /></div>
            <button ref={openButton} className="flip" type="button" aria-label={`${title}, read more`} onClick={() => flip(true)}>
              <b>{title}</b>
              <FlipIcon />
            </button>
          </div>
          <div className="face back glass" inert={!flipped} onClick={onBackClick}>
            <button ref={closeButton} className="close" type="button" aria-label="Flip back"><FlipIcon /></button>
            <div className="text" role="group" aria-label={title}>
              {story.map(([heading, text]) => (
                <Fragment key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" title="About" art={<Galaxy />}>
      <p className="quote rv">
        From mechanic, to solar, to now software, my path hasn’t exactly been conventional. But learning how and why things work, and building my own tools with it, is what I love to do.
      </p>
      <div className="grid3 tiles">
        {TILES.map((t) => <Tile key={t.title} {...t} />)}
      </div>
    </Section>
  );
}
