import { Check, Download, ListChecks } from "lucide-react";
import ApplicationIcon from "./ApplicationIcon";
import type { CatalogApplication } from "../../types/catalog";

export default function ApplicationCard({ app, selected, installed, onDetails }: {
  app: CatalogApplication;
  selected: boolean;
  installed: boolean;
  onDetails: () => void;
}) {
  return (
    <li className="career-app" data-installed={installed}>
      <ApplicationIcon imageUrl={app.image_url} />
      <div>
        <button className="career-app__name" type="button" aria-haspopup="dialog" onClick={onDetails}>{app.name}</button>
        {installed && <p className="career-app__status">Instalada mediante Flatpak</p>}
        {app.description && <p>{app.description}</p>}
      </div>
      <button className="career-app__action" type="button" aria-haspopup="dialog" aria-label={`Ver detalles de ${app.name}${installed ? ", instalada" : selected ? ", seleccionada" : ""}`} data-selected={selected} onClick={onDetails}>
        {installed ? <Check size={16} aria-hidden="true" />
          : selected ? <ListChecks size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
      </button>
    </li>
  );
}
