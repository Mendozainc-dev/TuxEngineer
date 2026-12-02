import { useEffect, useState } from "react";
import { CodeXml, Download } from "lucide-react";
import ApplicationDetails from "../components/catalog/ApplicationDetails";
import CareerCombos from "../components/catalog/CareerCombos";
import CareerGroups from "../components/catalog/CareerGroups";
import { getCareerCatalog } from "../api/catalog";
import type { Career, CareerCatalog, CatalogApplication } from "../types/catalog";
import "./Catalog.css";

export default function Catalog({ career, installed, installedForUser, onInstall, onUninstall }: {
  career?: Career;
  installed: ReadonlySet<string>;
  installedForUser: ReadonlySet<string>;
  onInstall: (id: string, configureFlathub: boolean) => Promise<string>;
  onUninstall: (id: string) => Promise<string>;
}) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [details, setDetails] = useState<CatalogApplication | null>(null);
  const [catalog, setCatalog] = useState<CareerCatalog>();
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const careerId = career?.id;

  useEffect(() => {
    if (!careerId) return;
    const controller = new AbortController();
    getCareerCatalog(careerId, controller.signal).then(
      (data) => { if (!controller.signal.aborted) setCatalog(data); },
      (failure: Error) => { if (!controller.signal.aborted) setError(failure.message); },
    );
    return () => controller.abort();
  }, [careerId, attempt]);

  const applicationCount = new Set(
    [...(catalog?.groups ?? []), ...(catalog?.combos ?? [])]
      .flatMap(({ applications }) => applications.map(({ id }) => id)),
  ).size;
  const isSoftware = career?.slug === "ingenieria-en-software";

  function toggle(ids: string[]) {
    setSelected((current) => {
      const next = new Set(current);
      const remove = ids.every((id) => current.has(id));
      for (const id of ids) {
        if (remove) next.delete(id);
        else next.add(id);
      }
      return next;
    });
  }

  return (
    <section className="workspace-view career-catalog" tabIndex={0} aria-labelledby="catalog-title">
      <header className="career-catalog__hero">
        <div>
          {isSoftware && <p className="career-catalog__eyebrow">{career.name}</p>}
          <h2 id="catalog-title">{isSoftware ? <>Construye productos <em>digitales.</em></> : career?.name ?? "Catálogo"}</h2>
          {isSoftware && <p>Un entorno completo para programar, documentar, probar y desplegar aplicaciones.</p>}
        </div>
        {applicationCount > 0 && <button className="career-catalog__install" type="button" disabled title="Instalación aún no disponible">
          <Download size={17} aria-hidden="true" /> Instalar selección{selected.size > 0 && ` (${selected.size})`}
        </button>}
      </header>

      {!career && <p>Selecciona una carrera.</p>}
      {career && !catalog && !error && <p role="status">Cargando herramientas…</p>}
      {error && <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => { setError(""); setAttempt((value) => value + 1); }}>Reintentar</button>
      </div>}
      {career && catalog && (
        <>
          {applicationCount > 0 && (
            <div className="career-catalog__kit">
              <span><CodeXml size={20} aria-hidden="true" /></span>
              <div>
                <strong>Kit recomendado</strong>
                <p>{applicationCount} {applicationCount === 1 ? "herramienta disponible" : "herramientas disponibles"} para {career.name}</p>
              </div>
            </div>
          )}
          {catalog.combos.length > 0 && <CareerCombos careerName={career.name} combos={catalog.combos} selected={selected} onToggle={toggle} />}
          {catalog.groups.length > 0 && <CareerGroups groups={catalog.groups} selected={selected} installed={installed} onDetails={setDetails} />}
          {!catalog.groups.length && !catalog.combos.length && <p>Esta carrera todavía no tiene grupos ni combos.</p>}
        </>
      )}
      {details && <ApplicationDetails app={details} selected={selected.has(details.id)}
        onClose={() => setDetails(null)} onInstall={onInstall} onUninstall={onUninstall} installed={installed} installedForUser={installedForUser} onToggle={() => toggle([details.id])} />}
    </section>
  );
}
