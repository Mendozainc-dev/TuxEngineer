import { isTauri } from "@tauri-apps/api/core";
import { openUrl } from "@tauri-apps/plugin-opener";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import CreatorSkills from "./CreatorSkills";
import CreatorReflection from "./CreatorReflection";
import "./CreatorProfile.css";

const credentials = [
  ["Formación", "Ingeniería en Tecnologías de la Información e Innovación Digital", "Universidad Politécnica de Pénjamo · En curso"],
  ["Reconocimiento", "Nominado al Premio Estatal de las Juventudes 2025", "Categoría Innovación y Tecnología"],
  ["Metodología", "Professional Scrum Master", "Planeación ágil, coordinación de equipos y entrega iterativa de productos"],
];

const instagram = "https://www.instagram.com/mendozainx";

export default function CreatorProfile() {
  const [linkError, setLinkError] = useState(false);

  return (
    <section className="creator-section" aria-labelledby="creator-title">
      <header className="creator-heading">
        <div>
          <p className="information__eyebrow">Creador del proyecto</p>
          <h3 id="creator-title">La persona detrás de <em>TuxEngineer.</em></h3>
        </div>
        <span>02 / AUTOR</span>
      </header>
      <div className="creator-profile">
        <div className="creator-profile__identity">
          <span className="creator-profile__initials" aria-hidden="true">SM</span>
          <p className="information__eyebrow">Desarrollador principal</p>
          <h4>Salvador Mendoza Muñoz</h4>
        </div>
        <div className="creator-profile__bio">
          <p>Soy estudiante de Ingeniería en TI, desarrollador Full-Stack y un apasionado de Linux, la ciberseguridad y el software abierto.</p>
          <p>Llevo más de cinco años aprendiendo y construyendo software de forma académica y autodidacta. Disfruto crear aplicaciones web, móviles y de escritorio, entender cómo funcionan los sistemas y convertir problemas técnicos en experiencias sencillas.</p>
          <p>Creé TuxEngineer porque quiero que más estudiantes puedan preparar su equipo Linux sin perder horas configurando herramientas. Mi objetivo es ofrecer una experiencia clara, ligera y útil, incluso en computadoras con recursos limitados.</p>
        </div>
      </div>
      <div className="creator-details">
        {credentials.map(([label, title, description]) => (
          <article key={label}><p className="information__eyebrow">{label}</p><strong>{title}</strong><p>{description}</p></article>
        ))}
      </div>
      <CreatorSkills />
      <footer className="creator-footer">
        <p>Me interesa colaborar en proyectos de software, Linux, educación tecnológica y soluciones con impacto real.</p>
        <a href={instagram} target="_blank" rel="noopener noreferrer" onClick={(event) => {
          if (!isTauri()) return;
          event.preventDefault();
          setLinkError(false);
          void openUrl(instagram).catch(() => setLinkError(true));
        }}>
          <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <rect x={2} y={2} width={20} height={20} rx={5} />
            <circle cx={12} cy={12} r={4} />
            <path d="M17.5 6.5h.01" strokeLinecap="round" />
          </svg>
          <span><small>Sígueme en Instagram</small><strong>@mendozainx</strong></span>
          <ArrowRight size={17} aria-hidden="true" />
        </a>
        {linkError && <p role="alert">No se pudo abrir Instagram.</p>}
      </footer>
      <CreatorReflection />
    </section>
  );
}
