import type { CareerCollection } from "../../types/catalog";
import ApplicationCard from "./ApplicationCard";

export default function CareerGroups({ groups, selected, onSelect }: {
  groups: CareerCollection[];
  selected: ReadonlySet<string>;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="career-catalog__groups">
      {groups.map(({ id, name, applications }) => (
        <section className="career-group" key={id} aria-label={name}>
          <header><h3>{name}</h3><span>{applications.length} {applications.length === 1 ? "aplicación" : "aplicaciones"}</span></header>
          {applications.length ? (
            <ul>{applications.map((app) => (
              <ApplicationCard key={app.id} app={app} selected={selected.has(app.id)} onSelect={() => onSelect(app.id)} />
            ))}</ul>
          ) : <p className="career-group__empty">Este grupo todavía no tiene aplicaciones.</p>}
        </section>
      ))}
    </div>
  );
}
