import { Download } from "lucide-react";
import type { CareerCollection } from "../../types/catalog";

export default function CareerCombos({ careerName, combos, selected, onToggle }: {
  careerName: string;
  combos: CareerCollection[];
  selected: ReadonlySet<string>;
  onToggle: (ids: string[]) => void;
}) {
  return (
    <section className="career-combos" aria-label={`Combos de ${careerName}`}>
      <div className="career-combos__heading">
        <span><Download size={18} aria-hidden="true" /></span>
        <div><h3>Instalación rápida</h3><p>Combos preparados para {careerName}</p></div>
      </div>
      <div className="career-combos__items">
        {combos.map(({ id, name, applications }) => {
          const ids = applications.map((application) => application.id);
          return (
            <button key={id} type="button" disabled={!ids.length}
              aria-pressed={ids.length > 0 && ids.every((appId) => selected.has(appId))}
              onClick={() => onToggle(ids)}>
              {name} <Download size={14} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
