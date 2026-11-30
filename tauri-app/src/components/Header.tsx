import { useEffect, useRef, useState } from "react";
import { getCatalogUpdatedAt, searchCatalog } from "../api/catalog";
import logo from "../assets/images/tuxengineer-logo.png";
import type { CatalogSearchResult } from "../types/catalog";
import "./Header.css";

const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeStyle: "medium" });

export default function Header() {
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("Consultando…");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CatalogSearchResult[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getCatalogUpdatedAt(controller.signal).then(
      (date) => {
        if (!controller.signal.aborted) setStatus(date ? dateFormat.format(new Date(date)) : "Sin fichas");
      },
      () => { if (!controller.signal.aborted) setStatus("No disponible"); },
    );

    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => {
      controller.abort();
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      searchCatalog(term, controller.signal).then(
        (items) => { if (!controller.signal.aborted) setResults(items); },
        (failure: Error) => { if (!controller.signal.aborted) setError(failure.message); },
      );
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function updateQuery(value: string) {
    setResults(null);
    setError("");
    setQuery(value);
  }

  return (
    <header className="app-header">
      <div className="app-header__brand">
        <img src={logo} width={48} height={58} alt="" />
        <div>
          <h1>TuxEngineer</h1>
          <p>Student Software Kit</p>
        </div>
      </div>
      <p className="app-header__status" title="Fecha de la última modificación de una ficha de aplicación">
        <span aria-hidden="true" />
        Última actualización del catálogo · {status}
      </p>
      <div className="app-header__search-area" role="search" aria-label="Catálogo"
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.target instanceof HTMLElement) {
            event.preventDefault();
            event.target.blur();
          }
        }}>
        <label className="app-header__search">
          <span className="app-header__search-icon" aria-hidden="true" />
          <input ref={input} type="search" aria-label="Buscar software" aria-keyshortcuts="Control+K Meta+K"
            placeholder="Buscar software" maxLength={120} value={query}
            onChange={(event) => updateQuery(event.target.value)} />
          <kbd aria-hidden="true">Ctrl K</kbd>
        </label>
        {query.trim() && <div className="catalog-search" role="region" aria-label="Resultados de búsqueda" tabIndex={0}>
          {error && <p role="alert">{error}</p>}
          {query.trim() && !error && !results && <p role="status">Buscando…</p>}
          {results?.length === 0 && <p role="status">No se encontraron aplicaciones.</p>}
          {Boolean(results?.length) && (
            <ul className="catalog-search__results">
              {results?.map((item) => (
                <li key={item.id}>
                  <strong>{item.name}</strong>
                  <code>{item.slug}</code>
                  {item.description && <p>{item.description}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>}
      </div>
    </header>
  );
}
