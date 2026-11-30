import { Check, SquareTerminal, Sun } from "lucide-react";

const principles = [
  { icon: Check, title: "Software verificado", text: "Fuentes confiables y versiones estables." },
  { icon: Sun, title: "Hecho para estudiantes", text: "Sin tecnicismos ni pasos innecesarios." },
  { icon: SquareTerminal, title: "Siempre transparente", text: "Cada comando es visible en la terminal." },
];

export default function ProjectOverview() {
  return (
    <>
      <header className="information__intro">
        <p className="information__eyebrow">Acerca del proyecto</p>
        <h2 id="information-title">Linux para <em>aprender.</em></h2>
        <p>Una forma más simple y humana de preparar tu computadora para la universidad.</p>
      </header>
      <section className="information__mission" aria-labelledby="information-mission">
        <span aria-hidden="true">01</span>
        <h3 id="information-mission">Menos tiempo configurando.<br />Más tiempo creando.</h3>
        <p>Reunimos herramientas libres, confiables y útiles en rutas pensadas para cada carrera. Tú eliges qué necesitas; nosotros hacemos clara cada decisión.</p>
      </section>
      <div className="information__principles">
        {principles.map(({ icon: Icon, title, text }) => (
          <article key={title}><Icon size={19} aria-hidden="true" /><strong>{title}</strong><p>{text}</p></article>
        ))}
      </div>
    </>
  );
}
