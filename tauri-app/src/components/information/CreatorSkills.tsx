import { BriefcaseBusiness, ChartNoAxesColumnIncreasing, CodeXml, Cpu, Orbit, SquareTerminal } from "lucide-react";
import {
  siAngular, siArduino, siAstro, siCplusplus, siDbeaver, siFlutter, siGit, siGithub, siGtk,
  siHashcat, siJavascript, siKalilinux, siLinux, siMetasploit, siMongodb, siOpenapiinitiative,
  siOwasp, siPostgresql, siPython, siQt, siReact, siRust, siSqlite, siTauri,
  type SimpleIcon,
} from "simple-icons";

const skills = [
  { icon: CodeXml, label: "Desarrollo web", title: "Interfaces y productos modernos",
    tools: [[siReact], [siAstro], [siAngular], [siJavascript], [siOpenapiinitiative, "OpenAPI"]] },
  { icon: Orbit, label: "Desktop y móvil", title: "Experiencias multiplataforma",
    tools: [[siTauri], [siQt], [siGtk], [siReact, "React Native"], [siFlutter]] },
  { icon: ChartNoAxesColumnIncreasing, label: "Datos", title: "Diseño y optimización estructural",
    tools: [[siPostgresql], [siMongodb], [siSqlite], [siDbeaver]] },
  { icon: Cpu, label: "Ciberseguridad", title: "Protección y análisis técnico",
    tools: [[siKalilinux], [siHashcat], [siOwasp], [siMetasploit]] },
  { icon: SquareTerminal, label: "Sistemas", title: "Linux, redes y servidores",
    tools: [[siLinux], [siGit], [siGithub], [siArduino]] },
  { icon: BriefcaseBusiness, label: "Lenguajes", title: "Herramientas para cada contexto",
    tools: [[siJavascript], [siPython], [siCplusplus], [null, "SQL"], [siRust]] },
] satisfies { icon: typeof Cpu; label: string; title: string; tools: [SimpleIcon | null, string?][] }[];

export default function CreatorSkills() {
  return (
    <div className="creator-capabilities">
      {skills.map(({ icon: Icon, label, title, tools }) => (
        <article key={label}>
          <span className="creator-capabilities__icon"><Icon size={20} aria-hidden="true" /></span>
          <p className="information__eyebrow">{label}</p>
          <strong>{title}</strong>
          <ul className="creator-capabilities__tools">
            {tools.map(([brand, label]) => {
              const name = label ?? brand?.title;
              return (
                <li key={name}>
                  {brand ? <svg viewBox="0 0 24 24" width={14} height={14} aria-hidden="true">
                    <path d={brand.path} fill={`#${brand.hex}`} />
                  </svg> : <span className="creator-capabilities__sql" aria-hidden="true">SQ</span>}
                  {name}
                </li>
              );
            })}
          </ul>
        </article>
      ))}
    </div>
  );
}
