import { Check, Download, Package } from "lucide-react";

export interface CatalogApplication {
  id: string;
  name: string;
  description: string;
  installed?: boolean;
}

export default function ApplicationCard({ app, selected, onSelect }: {
  app: CatalogApplication;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li className={`career-app${app.installed ? " career-app--installed" : ""}`}>
      <span className="career-app__icon"><Package size={17} aria-hidden="true" /></span>
      <div>
        <strong>{app.name}</strong>
        <p>{app.installed ? "Instalada en este sistema" : app.description}</p>
      </div>
      <button type="button" disabled={app.installed} aria-pressed={selected}
        aria-label={app.installed ? `${app.name} ya está instalada` : `Seleccionar ${app.name}`}
        onClick={onSelect}>
        {selected || app.installed ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
      </button>
    </li>
  );
}
