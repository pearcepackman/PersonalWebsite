import { useEffect, useRef, useState } from "react";
import Section from "./ui/Section";
import Badge from "./ui/Badge";
import { FlipIcon } from "./ui/icons";

const TURN_MS = 320; // matches the .flipcard transition

const JOBS = [
  {
    org: "Occams Group",
    href: "https://www.occamsgroup.com/",
    role: "Software / AI Engineer",
    dates: "April 2026 – Present",
    icon: "layers",
    title: "First Engineer on Internal Projects",
    lead: "I designed and built the recruiting platform their team now uses.",
    bullets: [
      "Built their recruiting platform end to end, by myself: architecture, Azure infrastructure, and 680+ automated tests behind CI/CD.",
      "Took it from an empty repo to a live v1 in about six weeks.",
      "Built 10+ AI features, like resume parsing and candidate scoring, through one Claude API layer with cost tracking and rate limits.",
      "One of two lead developers on an AI-powered CRM. I built the pipeline and leads modules and set up our sprints.",
      "Converted from intern to engineer.",
    ],
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Azure", "Claude API", "Playwright"],
    story: [
      "I joined Occams as an intern in April. Recruiting was running on a general-purpose CRM that didn’t fit how the team works, and I was given some basic requirements for something better. From there I planned the architecture, built the platform from an empty repo, and had v1 live in about six weeks.",
      "Once people were using it, the work became a conversation. I helped the recruiters get set up and met with them regularly, including one three-hour session where we walked through a real workday together, and what I heard in those meetings shaped what I built next. The feedback has been really positive, especially on AI features like resume parsing and candidate scoring.",
      "I also learned a lot along the way. I put off automated testing for longer than I should have, and it took a few attempts at login before I landed on Microsoft SSO, which is what the team had wanted from the start. Today I maintain the platform and keep adding to it, with more than 680 tests making sure new features don’t break the old ones.",
    ],
  },
  {
    org: "DAMS Lab",
    href: "https://damslabumbc.github.io/",
    place: ", UMBC",
    role: "Research Assistant",
    dates: "June 2025 – Present",
    icon: "waves",
    title: "Privacy-Preserving Indoor Navigation",
    lead: "Navigation that works inside buildings, where GPS doesn’t.",
    bullets: [
      "Built a real-time indoor navigation app using 20+ Bluetooth beacons across 3 floors of a UMBC building.",
      "Owned the hardware layer: beacon installation, signal processing, and device ranging, plus A* pathfinding across floors.",
      "Presented at three UMBC research days, including a live demo for the CSEE department chair.",
      "Developing the IoT hardware and firmware curriculum for SPACES, a new UMBC course launching in 2027.",
    ],
    tags: ["React Native", "Bluetooth Low Energy", "Signal Processing", "A* Pathfinding", "ESP32"],
    story: [
      "GPS is unreliable indoors, so our team placed Bluetooth beacons throughout a UMBC building and built an app that uses them to guide you from room to room. Your phone listens for the beacons around it, estimates your position from the strength of each signal, and finds the best route to where you’re going, even across floors.",
      "I led the hardware side of the project, from installing the beacons to turning their signals into distances the app could rely on. Bluetooth readings jump around a lot, so much of that work was filtering out the noise. I also designed the pathfinding between floors and built the screens that show your position and directions as you walk.",
      "Privacy shaped the project from the beginning, so the app gets you where you’re going without tracking you or storing any personal data. I’m now helping bring that same kind of hands-on IoT work into a new UMBC course launching in 2027.",
    ],
  },
];

function JobCard({ job }) {
  const [flipped, setFlipped] = useState(false);
  const [turn, setTurn] = useState(null);
  const card = useRef(null);
  const timer = useRef(0);
  const busyUntil = useRef(0);
  const moveFocus = useRef(false);

  const flip = () => {
    const now = performance.now();
    if (turn || now < busyUntil.current) return;
    moveFocus.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlipped(!flipped);
      return;
    }
    busyUntil.current = now + TURN_MS * 2;
    setTurn("out");
    timer.current = setTimeout(() => {
      setFlipped(!flipped);
      setTurn("in");
    }, TURN_MS);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // The far side has to be painted edge-on once before it can turn to face front.
  useEffect(() => {
    if (turn !== "in") return undefined;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setTurn(null));
    });
    return () => cancelAnimationFrame(frame);
  }, [turn]);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    card.current.querySelector(".side:not([inert]) .more").focus({ preventScroll: true });
    // On a phone the button sits far below the top of the side that just appeared.
    const wrapper = card.current.parentElement;
    if (wrapper.getBoundingClientRect().top < 0) wrapper.scrollIntoView({ block: "start" });
  }, [flipped]);

  const org = <a className="textlink" href={job.href} target="_blank" rel="noopener">{job.org}</a>;

  return (
    <div className="rv cell">
      <article ref={card} className="card glass frost flipcard" data-turn={turn ?? undefined}>
        <div className="side" inert={flipped}>
          <Badge icon={job.icon} />
          <div className="meta">
            <span>{org}{job.place} · {job.role}</span>
            <span>{job.dates}</span>
          </div>
          <h3>{job.title}</h3>
          <p className="lead">{job.lead}</p>
          <ul>
            {job.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="foot">
            <div className="tags">
              {job.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <button className="pill more" type="button" onClick={flip}><FlipIcon /><span>Read the Full Story</span></button>
          </div>
        </div>
        <div className="side" inert={!flipped}>
          <div className="meta">
            <span>{org}</span>
            <span>The Full Story</span>
          </div>
          <div className="story">
            {job.story.map((text) => <p key={text}>{text}</p>)}
          </div>
          <div className="foot">
            <button className="pill more" type="button" onClick={flip}><FlipIcon /><span>Back to Summary</span></button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Work() {
  return (
    <Section id="work" title="Work">
      <div className="grid2">
        {JOBS.map((job) => <JobCard key={job.org} job={job} />)}
      </div>
      <div className="strip glass frost rv">
        <Badge icon="trophy" small />
        <b>
          <a className="textlink" href="https://devpost.com/software/d-kh8jf4" target="_blank" rel="noopener">
            HackHounds 2025 · Best Computer Vision
          </a>
        </b>
        <p>A goal-tracking app that checks your progress with image recognition, built with a team in 24 hours.</p>
      </div>
    </Section>
  );
}
