import ApplicationCard, { type CatalogApplication } from "./ApplicationCard";

export interface CatalogGroup {
  name: string;
  applications: CatalogApplication[];
}

export default function CareerGroups({ groups, selected, onSelect }: {
  groups: CatalogGroup[];
  selected: ReadonlySet<string>;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="career-catalog__groups">
      {groups.map(({ name, applications }) => (
        <section className="career-group" key={name} aria-label={name}>
          <header><h3>{name}</h3><span>{applications.length} aplicaciones</span></header>
          <ul>
            {applications.map((app) => (
              <ApplicationCard key={app.id} app={app} selected={selected.has(app.id)} onSelect={() => onSelect(app.id)} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
