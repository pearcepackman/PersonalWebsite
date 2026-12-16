import Section from "./ui/Section";

const SCHOOLS = [
  {
    name: "University of Maryland, Baltimore County",
    href: "https://www.umbc.edu/",
    degree: "B.S. Computer Science",
    dates: "Aug 2024 – Dec 2026",
    gpa: "GPA 3.59",
    details: " · UMBC Racing Team · Research with the DAMS Lab",
    coursework: ["Software Engineering", "Operating Systems", "Computer Security", "Parallel and Distributed Processing", "Algorithms", "Malware Analysis"],
  },
  {
    name: "Carroll Community College",
    href: "https://www.carrollcc.edu/",
    degree: "A.A. Arts and Sciences",
    dates: "Aug 2022 – May 2024",
    gpa: "GPA 3.83",
    details: ", Magna Cum Laude · Phi Theta Kappa Honor Society",
    coursework: ["Python", "C++"],
  },
];

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid2">
        {SCHOOLS.map((s) => (
          <div key={s.name} className="card glass frost edu rv">
            <div className="meta">
              <span>{s.degree}</span>
              <span>{s.dates}</span>
            </div>
            <h3><a className="textlink" href={s.href} target="_blank" rel="noopener">{s.name}</a></h3>
            <p className="eduline"><b>{s.gpa}</b>{s.details}</p>
            <p className="lab">Coursework</p>
            <div className="tags">
              {s.coursework.map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
