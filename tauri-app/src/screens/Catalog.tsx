import { useState } from "react";
import { CodeXml, Download } from "lucide-react";
import CareerCombos from "../components/catalog/CareerCombos";
import CareerGroups from "../components/catalog/CareerGroups";
import type { Career } from "../types/catalog";
import { softwareCombos, softwareGroups } from "./softwarePreview";
import "./Catalog.css";

export default function Catalog({ career }: { career?: Career }) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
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
        {isSoftware && <button className="career-catalog__install" type="button" disabled title="Instalación aún no disponible">
          <Download size={17} aria-hidden="true" /> Instalar selección{selected.size > 0 && ` (${selected.size})`}
        </button>}
      </header>

      {isSoftware ? (
        <>
          <div className="career-catalog__kit">
            <span><CodeXml size={20} aria-hidden="true" /></span>
            <div><strong>Kit recomendado</strong><p>16 herramientas seleccionadas para Software</p></div>
            <small>Vista previa</small>
          </div>
          <CareerCombos combos={softwareCombos} selected={selected} onToggle={toggle} />
          <CareerGroups groups={softwareGroups} selected={selected} onSelect={(id) => toggle([id])} />
        </>
      ) : <p>{career ? "Esta carrera todavía no tiene herramientas en la vista previa." : "Selecciona una carrera."}</p>}
    </section>
  );
}
