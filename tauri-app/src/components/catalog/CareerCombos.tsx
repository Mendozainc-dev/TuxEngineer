import { Download } from "lucide-react";

export interface CatalogCombo {
  name: string;
  applicationIds: string[];
}

export default function CareerCombos({ combos, selected, onToggle }: {
  combos: CatalogCombo[];
  selected: ReadonlySet<string>;
  onToggle: (ids: string[]) => void;
}) {
  return (
    <section className="career-combos" aria-label="Combos de Software">
      <div className="career-combos__heading">
        <span><Download size={18} aria-hidden="true" /></span>
        <div><h3>Instalación rápida</h3><p>Combos preparados para Software</p></div>
      </div>
      <div className="career-combos__items">
        {combos.map(({ name, applicationIds }) => (
          <button key={name} type="button" aria-pressed={applicationIds.every((id) => selected.has(id))}
            onClick={() => onToggle(applicationIds)}>
            {name} <Download size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}
