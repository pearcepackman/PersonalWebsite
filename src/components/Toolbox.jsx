import Voyager from "./sky/Voyager";
import Section from "./ui/Section";
import Badge from "./ui/Badge";
import Logo from "./ui/Logo";

// Each item is [label, logo]. The logo is optional.
const KIT = [
  ["Languages", "code", [["TypeScript", "typescript"], ["C++", "cplusplus"], ["C", "c"], ["C#"], ["JavaScript", "javascript"], ["Python", "python"], ["SQL"], ["Bash", "bash"]]],
  ["Frontend", "layers", [["React", "react"], ["React Native", "react"], ["Qt", "qt"], ["Tailwind CSS", "tailwind"], ["HTML", "html"], ["CSS", "css"]]],
  ["Backend", "bars", [["Node.js", "node"], ["Express", "express"], ["PostgreSQL", "postgres"], ["Prisma", "prisma"], ["REST APIs"], ["Zod"]]],
  ["Cloud and Testing", "gear", [["Azure", "azure"], ["Docker", "docker"], ["GitHub Actions", "actions"], ["Jest", "jest"], ["Playwright", "playwright"], ["Supertest"]]],
  ["AI", "spark", [["Claude API"], ["Claude Code"], ["AI Agents"], ["Prompt Caching"]]],
  ["Auth and Integrations", "lock", [["Microsoft Graph"], ["Azure AD / SSO", "azure"], ["JWT"]]],
  ["Embedded and Systems", "waves", [["ESP32"], ["BLE"], ["MQTT"], ["IoT"], ["OpenMP"], ["HIP"]]],
  ["Tools", "terminal", [["Git", "git"], ["GitHub", "github"], ["Jira", "jira"], ["Linux", "linux"], ["Windows", "windows"]]],
];

export default function Toolbox() {
  return (
    <Section id="toolbox" title="Toolbox" art={<Voyager />}>
      <div className="grid4">
        {KIT.map(([title, icon, items]) => (
          <div key={title} className="rv">
            <div className="kit glass">
              <div className="top">
                <Badge icon={icon} small />
                <h3>{title}</h3>
              </div>
              <div className="chips">
                {items.map(([label, logo]) => (
                  <span key={label} className="chip">{logo && <Logo name={logo} />}{label}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
