import { Check, Download, Package } from "lucide-react";
import type { CatalogApplication } from "../../types/catalog";

export default function ApplicationCard({ app, selected, onSelect }: {
  app: CatalogApplication;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li className="career-app">
      <span className="career-app__icon">
        {app.image_url?.startsWith("https://")
          ? <img src={app.image_url} width={24} height={24} alt="" loading="lazy" referrerPolicy="no-referrer" />
          : <Package size={17} aria-hidden="true" />}
      </span>
      <div>
        <strong>{app.name}</strong>
        {app.description && <p>{app.description}</p>}
      </div>
      <button type="button" aria-pressed={selected} aria-label={`Seleccionar ${app.name}`} onClick={onSelect}>
        {selected ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
      </button>
    </li>
  );
}
