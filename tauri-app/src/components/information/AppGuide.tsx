import { BookOpen, Boxes, Search, SquareTerminal } from "lucide-react";
import "./AppGuide.css";

const steps = [
  {
    icon: BookOpen,
    title: "Elige tu especialidad",
    text: "Empieza por tu carrera para encontrar software relacionado con tus materias. La barra lateral te permite cambiar de área cuando quieras explorar otras herramientas.",
  },
  {
    icon: Search,
    title: "Encuentra una herramienta",
    text: "Escribe el nombre de una aplicación o su identificador en Buscar software. Puedes abrir la búsqueda con Ctrl+K y leer la descripción de cada resultado antes de decidir.",
  },
  {
    icon: Boxes,
    title: "Explora grupos y combos",
    text: "Los grupos reúnen herramientas de un mismo tema, como desarrollo o bases de datos. Los combos agrupan aplicaciones que se complementan para una tarea, como preparar un entorno de desarrollo web.",
  },
  {
    icon: SquareTerminal,
    title: "Sigue la instalación",
    text: "El flujo de instalación está pensado para mostrar en la terminal inferior el avance y el resultado de cada operación. En esta versión ya puedes consultar el catálogo y ver la terminal; la instalación desde la app sigue en desarrollo.",
  },
];

export default function AppGuide() {
  return (
    <section className="app-guide" aria-labelledby="app-guide-title">
      <header>
        <h3 id="app-guide-title">Qué puedes hacer con TuxEngineer</h3>
        <p>TuxEngineer reúne herramientas para estudiar y trabajar en Linux. Puedes empezar por tu carrera si estás preparando un equipo desde cero, o buscar directamente una aplicación si ya sabes cuál necesitas.</p>
      </header>

      <div className="app-guide__steps">
        {steps.map(({ icon: Icon, title, text }) => (
          <article key={title}>
            <span className="app-guide__icon"><Icon size={19} aria-hidden="true" /></span>
            <h4>{title}</h4>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <aside className="app-guide__example" aria-labelledby="app-guide-example">
        <h4 id="app-guide-example">Un ejemplo para empezar</h4>
        <p>Si estás cursando Ingeniería en Software y necesitas un editor para una práctica, abre <strong>Buscar software</strong>, escribe <strong>Visual Studio Code</strong> y consulta su ficha en los resultados. Si todavía estás decidiendo qué herramientas necesitas, empieza por la carrera para orientarte.</p>
      </aside>
    </section>
  );
}
