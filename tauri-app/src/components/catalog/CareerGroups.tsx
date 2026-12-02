import type { CareerCollection, CatalogApplication } from "../../types/catalog";
import ApplicationCard from "./ApplicationCard";

export default function CareerGroups({ groups, selected, installed, onDetails }: {
  groups: CareerCollection[];
  selected: ReadonlySet<string>;
  installed: ReadonlySet<string>;
  onDetails: (app: CatalogApplication) => void;
}) {
  return (
    <div className="career-catalog__groups">
      {groups.map(({ id, name, applications }) => (
        <section className="career-group" key={id} aria-label={name}>
          <header><h3>{name}</h3><span>{applications.length} {applications.length === 1 ? "aplicación" : "aplicaciones"}</span></header>
          {applications.length ? (
            <ul>{applications.map((app) => (
              <ApplicationCard key={app.id} app={app} selected={selected.has(app.id)}
                installed={app.installers.some(({ method, package_identifier }) => method === "flatpak" && installed.has(package_identifier))}
                onDetails={() => onDetails(app)} />
            ))}</ul>
          ) : <p className="career-group__empty">Este grupo todavía no tiene aplicaciones.</p>}
        </section>
      ))}
    </div>
  );
}
