import { Cpu } from "lucide-react";
import "./CreatorReflection.css";

const technical = [
  "Durante el desarrollo de este proyecto utilicé inteligencia artificial como herramienta de apoyo, no como sustituto de mi conocimiento, mi criterio ni mi capacidad de razonamiento. Mis decisiones se fundamentan en principios de arquitectura, programación, seguridad y experiencia de usuario, así como en los conocimientos que he adquirido de manera académica, profesional y autodidacta.",
  "La tecnología puede acelerar una parte del proceso; comprender el problema, definir el sistema y responsabilizarse del resultado sigue siendo una tarea humana.",
  "Soy consciente de que la diversidad y amplitud de mis habilidades técnicas pueden generar distintas percepciones en las personas. En algunas ocasiones, la confianza con la que comparto mis conocimientos, la profundidad con la que abordo determinados temas o la ambición con la que planteo mis proyectos pueden interpretarse como expresiones de ego, pretensión o un intento de aparentar capacidades mayores a las que realmente poseo.",
  "En una época en la que la inteligencia artificial facilita el acceso al conocimiento y la generación de soluciones, también comprendo que puedan surgir dudas sobre el origen de determinadas capacidades o resultados. Sin embargo, la existencia de estas herramientas no elimina el valor de la preparación, la experiencia, la curiosidad ni la comprensión técnica que una persona desarrolla a lo largo del tiempo.",
  "Estas percepciones también han influido en mi manera de expresarme y de compartir aquello que sé. En ocasiones, me han llevado a cuestionar hasta qué punto mostrar mis capacidades puede ser interpretado de una manera diferente a la que pretendo.",
  "No necesito minimizar mis conocimientos para demostrar humildad, de la misma manera que tampoco necesito exagerarlos para demostrar capacidad.",
  "Mi conocimiento es fruto de años de curiosidad, práctica constante, vocación y un interés genuino por entender la tecnología más allá de lo superficial. He tenido la oportunidad de compartir y aplicar estos conocimientos en diferentes entornos académicos y técnicos, donde compañeros, docentes y profesionales han podido observar mi manera de trabajar, razonar y resolver problemas. Valoro su reconocimiento y retroalimentación como parte de mi formación, no como una medida de superioridad frente a otras personas.",
  "Me gusta compartir lo que sé, explorar problemas complejos y llevar mis capacidades más allá de aquello que ya domino. Mi intención no es construir una imagen de alguien que lo sabe todo, sino conservar la libertad de expresar mis conocimientos, intereses y aspiraciones sin que la confianza en mis propias habilidades implique necesariamente una falta de humildad.",
  "Antes de adoptar una solución, procuro consultar la documentación, comparar fuentes, analizar sus limitaciones y realizar pruebas que me permitan comprobar su funcionamiento dentro del contexto del proyecto. No considero suficiente que una respuesta parezca correcta: necesito comprenderla, cuestionarla y validar sus resultados.",
  "Confío en mis capacidades y valoro el esfuerzo que he dedicado a desarrollarlas, sin asumir que mis conocimientos son absolutos. Considero que la confianza técnica debe estar acompañada de argumentos, evidencia, responsabilidad y apertura a la crítica. Estoy dispuesto a explicar mis decisiones, demostrar mis conocimientos mediante el trabajo y reconocer aquello que todavía desconozco.",
  "Para mí, la humildad no consiste en negar lo que sabemos, sino en reconocer que, independientemente de cuánto hayamos aprendido, siempre existe algo más por comprender.",
  "Mi manera de trabajar prioriza investigar, cuestionar requisitos, definir restricciones y diseñar los flujos antes de escribir código. Valoro la eficiencia, pero también considero fundamental que cada solución tenga razones claras, estructura y propósito. Para mí, construir un sistema implica comprender tanto su funcionamiento como las consecuencias de las decisiones que lo hacen posible.",
  "TuxEngineer representa esa forma de construir: una idea desarrollada con fundamentos, pensada con detenimiento y cuidada más allá de lo estrictamente necesario para cumplir con un objetivo.",
  "Esta filosofía se sostiene en principios que procuro aplicar en cada uno de mis proyectos:",
];

const principles = [
  "Comprender antes de implementar.",
  "Investigar antes de adoptar.",
  "Diseñar antes de programar.",
  "Validar antes de confiar.",
  "Documentar para preservar el conocimiento.",
  "Asumir responsabilidad por cada decisión.",
  "Construir con propósito, no únicamente por cumplir.",
  "Mantener la disposición de aprender y corregir.",
];

const trajectory = [
  "Desde la primaria hasta la preparatoria era común que otras personas me identificaran como «el inteligente» o «el matadito». Durante aquellos años asocié parte de mi identidad con esa percepción y con las expectativas que surgían de ella.",
  "En la universidad, sin embargo, no siempre he obtenido las mejores calificaciones y también he cometido errores durante mi proceso académico. Ambas etapas forman parte de mi historia y me han permitido comprender que una etiqueta, una calificación o un momento difícil no representan por completo las capacidades de una persona ni determinan aquello que puede llegar a construir.",
  "Cada vez que asumo un proyecto, procuro desarrollar algo bien pensado, útil y con identidad. Encuentro satisfacción en comprender los problemas, explorar alternativas y convertir las ideas en soluciones que tengan sentido.",
  "Con el tiempo, mi manera de entender la inteligencia también ha cambiado. Ya no la concibo como saberlo todo o ser mejor que alguien más, sino como la disposición para aprender, profundizar, corregir y transformar el conocimiento en algo útil.",
  "He tenido la oportunidad de compartir experiencias con compañeros, docentes y profesionales de distintas áreas que han contribuido a mi formación. Sus observaciones, enseñanzas y reconocimiento me han permitido identificar fortalezas, comprender mis áreas de mejora y reafirmar mi interés por la tecnología y la gestión de proyectos.",
  "Mi participación en cursos, talleres y otros espacios de formación ha fortalecido mi pensamiento crítico y mi capacidad para documentar, comunicar y fundamentar decisiones. Valoro estas experiencias no únicamente por los conocimientos adquiridos, sino por las personas y perspectivas que me han permitido conocer.",
  "Mi curiosidad no se limita a la tecnología. También me interesa comprender temas económicos, administrativos y empresariales, además de explorar el deporte, la música y otras expresiones culturales.",
  "Disfruto conectar conocimientos de distintas áreas porque considero que los problemas rara vez pertenecen a una sola disciplina. Comprender su dimensión humana, operativa, económica y cultural me permite observarlos desde perspectivas que van más allá del código.",
  "También imagino estudiar otras disciplinas, desarrollar ideas de negocio y emprender proyectos que integren tecnología, gestión, creatividad y cultura. No veo estos intereses como caminos separados, sino como expresiones de una misma curiosidad y de una identidad que continúa evolucionando.",
  "Confío en mis habilidades, disfruto ponerlas a prueba y me entusiasma descubrir hasta dónde puedo desarrollarlas. Al mismo tiempo, reconozco cuánto me falta por conocer y deseo conservar la libertad de explorar, equivocarme, cambiar de perspectiva y seguir aprendiendo.",
  "No aspiro a construir una identidad basada únicamente en lo que sé, sino también en aquello que soy capaz de aprender, compartir y aportar.",
];

const gratitude = [
  "Agradezco profundamente a todas las personas que han acompañado mi formación académica, profesional y personal. Cada enseñanza, corrección, conversación y oportunidad ha influido en la persona que soy y en la manera en que decido construir.",
  "Reconozco el valor de quienes han compartido sus conocimientos conmigo, de quienes me han motivado a explorar nuevas posibilidades y también de quienes han cuestionado mis ideas. Todas esas experiencias han contribuido a fortalecer mi criterio y ampliar mi perspectiva.",
  "Si en algún momento mi exigencia, mi manera de expresar una opinión técnica o la firmeza con la que he defendido una idea han resultado ofensivas para alguien, ofrezco una disculpa sincera.",
  "Comprendo que tener fundamentos para sostener una postura no elimina la responsabilidad de comunicarla con respeto. Continúo aprendiendo a escuchar otras perspectivas, reconocer diferentes formas de trabajar y equilibrar la convicción técnica con la empatía.",
  "Considero que el crecimiento profesional no puede separarse completamente del crecimiento personal. Desarrollar conocimientos y habilidades es importante, pero también lo es aprender a colaborar, reconocer los esfuerzos de otras personas y comprender el impacto que nuestras decisiones pueden tener sobre ellas.",
  "Para mí, la ingeniería no consiste únicamente en dominar herramientas, escribir código o conseguir un título. Consiste en comprender, razonar, aprender de los errores, asumir responsabilidades y crear soluciones que tengan sentido.",
  "Cada proyecto que desarrollo representa una oportunidad para aplicar lo aprendido, cuestionar mis propios conocimientos y contribuir, desde mis posibilidades, a resolver una necesidad. Aspiro a que mi trabajo refleje no solamente mis capacidades técnicas, sino también los valores y principios bajo los cuales decido construir.",
  "Esta reflexión no pretende presentarme como alguien que ha terminado de aprender. Por el contrario, representa una forma de pensar que deseo conservar y fortalecer a lo largo de mi trayectoria, independientemente de las tecnologías que utilice, los proyectos que emprenda o las disciplinas que llegue a explorar.",
  "Quiero seguir creciendo como desarrollador, como profesional, como colaborador y, sobre todo, como persona.",
];

export default function CreatorReflection() {
  return (
    <aside className="creator-reflection" aria-labelledby="creator-reflection-title">
      <span className="creator-reflection__icon"><Cpu size={22} aria-hidden="true" /></span>
      <div>
        <p className="information__eyebrow">Una reflexión sobre mi forma de trabajar</p>
        <h4 id="creator-reflection-title">Pensar antes de construir también es ingeniería.</h4>
        <em>Una reflexión personal sobre el conocimiento, la tecnología y la responsabilidad de construir.</em>
        <section>
          <h5>01. Criterio técnico y forma de trabajar</h5>
          {technical.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul>
            {principles.map((principle) => <li key={principle}><span aria-hidden="true">✓</span> {principle}</li>)}
          </ul>
          <p>Reconozco que el trabajo en equipo también representa un espacio de aprendizaje personal. Mi inclinación hacia el análisis y la profundidad técnica puede generar diferencias frente a otras formas de abordar un proyecto. He aprendido que colaborar implica comprender distintas prioridades, escuchar perspectivas y encontrar un equilibrio entre la calidad, el tiempo y los recursos disponibles.</p>
          <p>Valoro los entornos donde existe libertad para preguntar, proponer, debatir con respeto y tomar decisiones conscientes. En ellos busco aportar organización, comunicación, liderazgo técnico y una visión que permita transformar objetivos complejos en planes realizables, reconociendo también el valor de las capacidades y experiencias de quienes me acompañan.</p>
        </section>
        <section>
          <h5>02. Trayectoria, vocación e identidad</h5>
          {trajectory.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section>
          <h5>03. Gratitud, responsabilidad y crecimiento</h5>
          {gratitude.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <strong>El conocimiento importa; la manera en que lo utilizamos y lo compartimos importa todavía más.</strong>
        </section>
      </div>
    </aside>
  );
}
