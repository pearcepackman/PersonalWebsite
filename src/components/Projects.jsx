import { useEffect, useRef, useState } from "react";
import collision from "../assets/projects/collision.webp";
import collisionDemo from "../assets/projects/collision-demo.mp4";
import corepanel from "../assets/projects/corepanel.webp";
import corepanelDemo from "../assets/projects/corepanel-demo.mp4";
import smarthome from "../assets/projects/smarthome.webp";
import smarthomeDemo from "../assets/projects/smarthome-demo.mp4";
import Section from "./ui/Section";
import Badge from "./ui/Badge";
import { GoIcon } from "./ui/icons";

const PROJECTS = [
  {
    title: "Planet Collision Simulator",
    href: "https://github.com/pearcepackman/CMSC483-Collision-Simulation",
    icon: "orbit",
    image: { src: collision, width: 900, height: 563, alt: "Two planets mid-collision, thousands of glowing particles colored by impact heat" },
    demo: collisionDemo,
    text: "Two planets made of thousands of particles, smashing together in real time. With 64,000 particles, the GPU computes gravity 216x faster than one CPU core, and the full simulation holds 60 fps with 10,000. Built with a classmate for Parallel and Distributed Processing.",
    tags: ["C++", "OpenMP", "HIP", "Barnes-Hut", "Python"],
  },
  {
    title: "CorePanel",
    href: "https://github.com/pearcepackman/CorePanel",
    icon: "bars",
    image: { src: corepanel, width: 816, height: 644, alt: "CorePanel showing live CPU, GPU, RAM and disk charts" },
    demo: corepanelDemo,
    whole: true,
    text: "A desktop system monitor built with Qt. It reads live hardware sensor data and charts CPU and GPU usage and temperature, along with RAM and disk usage, in real time.",
    tags: ["C++", "C#", "Qt", "QtCharts"],
  },
  {
    title: "Smart Home Dashboard",
    href: "https://github.com/pearcepackman/Smart-home-dashboard",
    icon: "ping",
    image: { src: smarthome, width: 592, height: 1280, alt: "Phone app showing live air quality, light and motion readings" },
    demo: smarthomeDemo,
    phone: true,
    text: "A full-stack IoT platform. An ESP32 reads temperature, humidity, gas, and motion and sends it over USB serial to a Node.js backend, which feeds a React Native app.",
    tags: ["ESP32", "React Native", "Node.js", "SQLite"],
  },
];

// Nothing downloads until the row is on screen. The still shows until the first frame is ready.
function Demo({ src }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const video = ref.current;
    // React sets the muted property but not the attribute, and iOS checks the attribute.
    video.defaultMuted = true;
    let visible = false;
    // Phones can refuse autoplay, for example in Low Power Mode. They allow it after a tap.
    const start = () => {
      if (visible) video.play().catch(() => addEventListener("touchend", start, { once: true }));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.at(-1).intersectionRatio >= 0.25;
        if (visible) start();
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => {
      visible = false;
      removeEventListener("touchend", start);
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      data-playing={playing}
      onPlaying={() => setPlaying(true)}
    />
  );
}

function Project({ title, href, icon, image, demo, phone, whole, text, tags }) {
  const media = (
    <>
      <img {...image} loading="lazy" />
      {demo && <Demo src={demo} />}
    </>
  );

  return (
    <div className="rv">
      <a className="proj glass frost" href={href} target="_blank" rel="noopener">
        {phone ? (
          <div className="pic phone"><div className="device">{media}</div></div>
        ) : (
          <div className={whole ? "pic whole" : "pic"}>{media}</div>
        )}
        <div className="body">
          <div className="top">
            <Badge icon={icon} small />
            <h3>{title}</h3>
            <GoIcon />
          </div>
          <p>{text}</p>
          <div className="tags">
            {tags.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="plist">
        {PROJECTS.map((p) => <Project key={p.title} {...p} />)}
      </div>
    </Section>
  );
}
