import logo from "../assets/images/tuxengineer-logo.png";
import "./Header.css";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <img src={logo} width={48} height={58} alt="" />
        <div>
          <h1>TuxEngineer</h1>
          <p>Student Software Kit</p>
        </div>
      </div>
      <p className="app-header__status">
        <span aria-hidden="true" />
        Última actualización del catálogo · Pendiente
      </p>
      <button className="app-header__search" type="button" disabled>
        <span className="app-header__search-icon" aria-hidden="true" />
        <span>Buscar software</span>
        <kbd>Ctrl K</kbd>
      </button>
    </header>
  );
}
