import {
  ArrowRight, ArrowUpRight, BriefcaseBusiness, CarFront, ChartNoAxesColumnIncreasing, CodeXml,
  Cpu, FlaskConical, Info, LayoutGrid, Settings, Sun,
} from "lucide-react";
import "./Sidebar.css";

export const careers = [
  { label: "Software", icon: CodeXml },
  { label: "Industrial", icon: ChartNoAxesColumnIncreasing },
  { label: "Administración", icon: BriefcaseBusiness },
  { label: "Gestión", icon: LayoutGrid },
  { label: "Logística", icon: ArrowRight },
  { label: "Química", icon: FlaskConical },
  { label: "Agricultura", icon: Sun },
  { label: "Mecatrónica", icon: Cpu },
  { label: "Automotriz", icon: CarFront },
] as const;

export type CareerName = (typeof careers)[number]["label"];

interface SidebarProps {
  selected: CareerName;
  onSelect: (career: CareerName) => void;
}

export default function Sidebar({ selected, onSelect }: SidebarProps) {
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
        {careers.map(({ label, icon: Icon }) => (
          <button key={label} type="button" aria-pressed={label === selected} onClick={() => onSelect(label)}>
            <Icon size={17} aria-hidden="true" />
            <span>{label}</span>
            {label === selected && <ArrowUpRight className="career-sidebar__arrow" size={13} aria-hidden="true" />}
          </button>
        ))}
      </nav>
      <div className="career-sidebar__footer">
        <button type="button" disabled><Info size={17} aria-hidden="true" /> Información</button>
        <button type="button" disabled><Settings size={17} aria-hidden="true" /> Configuración</button>
      </div>
    </aside>
  );
}
