import { Check, Download } from "lucide-react";
import ApplicationIcon from "./ApplicationIcon";
import type { CatalogApplication } from "../../types/catalog";

export default function ApplicationCard({ app, selected, onDetails }: {
  app: CatalogApplication;
  selected: boolean;
  onDetails: () => void;
}) {
  return (
    <li className="career-app">
      <ApplicationIcon imageUrl={app.image_url} />
      <div>
        <button className="career-app__name" type="button" aria-haspopup="dialog" onClick={onDetails}>{app.name}</button>
        {app.description && <p>{app.description}</p>}
      </div>
      <button className="career-app__action" type="button" aria-haspopup="dialog" aria-label={`Ver detalles de ${app.name}${selected ? ", seleccionada" : ""}`} data-selected={selected} onClick={onDetails}>
        {selected ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
      </button>
    </li>
  );
}
