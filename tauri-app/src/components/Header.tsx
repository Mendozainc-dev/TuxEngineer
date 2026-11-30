import { useEffect, useRef, useState } from "react";
import { getCatalogUpdatedAt, searchCatalog } from "../api/catalog";
import logo from "../assets/images/tuxengineer-logo.png";
import type { CatalogSearchResult } from "../types/catalog";
import "./Header.css";

const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeStyle: "medium" });

export default function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("Consultando…");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CatalogSearchResult[] | null>(null);
  const [error, setError] = useState("");

  function openSearch() {
    if (!dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    input.current?.focus();
  }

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
        openSearch();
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
      <button className="app-header__search" type="button" aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K" onClick={openSearch}>
        <span className="app-header__search-icon" aria-hidden="true" />
        <span>Buscar software</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog className="catalog-search" ref={dialog} aria-labelledby="catalog-search-title"
        onClose={() => updateQuery("")}>
        <div className="catalog-search__heading">
          <h2 id="catalog-search-title">Buscar software</h2>
          <button type="button" onClick={() => dialog.current?.close()}>Cerrar</button>
        </div>
        <input ref={input} type="search" aria-label="Nombre o identificador de la aplicación"
          placeholder="Nombre o identificador" maxLength={120} value={query}
          onChange={(event) => updateQuery(event.target.value)} />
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
      </dialog>
    </header>
  );
}
