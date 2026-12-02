import {
  ArrowRight, ArrowUpRight, BriefcaseBusiness, CarFront, ChartNoAxesColumnIncreasing, CodeXml,
  Cpu, FlaskConical, Info, LayoutGrid, Settings, Sun,
} from "lucide-react";
import type { Career } from "../types/catalog";
import "./Sidebar.css";

const careerIcons = new Map([
  ["ingenieria-en-software", CodeXml],
  ["industrial", ChartNoAxesColumnIncreasing],
  ["administracion", BriefcaseBusiness],
  ["gestion", LayoutGrid],
  ["logistica", ArrowRight],
  ["quimica", FlaskConical],
  ["agricultura", Sun],
  ["mecatronica", Cpu],
  ["automotriz", CarFront],
]);

interface SidebarProps {
  careers: Career[] | null;
  selected: string | undefined;
  error: string;
  onSelect: (id: string) => void;
  showInformation: boolean;
  onInformation: () => void;
  showSettings: boolean;
  onSettings: () => void;
  onRetry: () => void;
}

export default function Sidebar({ careers, selected, error, onSelect, onRetry, showInformation, onInformation, showSettings, onSettings }: SidebarProps) {
  return (
    <aside className="career-sidebar" aria-labelledby="career-sidebar-title">
      <div className="career-sidebar__heading">
        <span><LayoutGrid size={17} aria-hidden="true" /></span>
        <div>
          <h2 id="career-sidebar-title">Carreras</h2>
          <p>Elige tu especialidad</p>
        </div>
      </div>
      <nav className="career-sidebar__nav" aria-label="Carreras">
        {error && <div role="alert"><p>{error}</p><button type="button" onClick={onRetry}>Reintentar</button></div>}
        {!careers && !error && <p role="status">Cargando carreras…</p>}
        {careers?.length === 0 && <p role="status">Todavía no hay carreras.</p>}
        {careers?.map(({ id, name, slug }) => {
          const Icon = careerIcons.get(slug) ?? LayoutGrid;
          return (
            <button key={id} type="button" aria-pressed={id === selected} onClick={() => onSelect(id)}>
              <Icon size={17} aria-hidden="true" />
              <span>{name}</span>
              {id === selected && <ArrowUpRight className="career-sidebar__arrow" size={13} aria-hidden="true" />}
            </button>
          );
        })}
      </nav>
      <div className="career-sidebar__footer">
        <button type="button" aria-pressed={showInformation} onClick={onInformation}><Info size={17} aria-hidden="true" /> Información</button>
        <button type="button" aria-pressed={showSettings} onClick={onSettings}><Settings size={17} aria-hidden="true" /> Configuración</button>
      </div>
    </aside>
  );
}
