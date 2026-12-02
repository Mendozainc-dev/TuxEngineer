import { useLayoutEffect, useRef } from "react";
import { Check, Download, Info, SquareTerminal } from "lucide-react";
import type { CatalogApplication } from "../../types/catalog";
import ApplicationIcon from "./ApplicationIcon";
import "./ApplicationDetails.css";

export default function ApplicationDetails({ app, selected, onClose, onToggle }: {
  app: CatalogApplication;
  selected: boolean;
  onClose: () => void;
  onToggle: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    const trigger = document.activeElement;
    element?.showModal();
    cancel.current?.focus();
    return () => {
      element?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);

  return (
    <dialog className="application-details" ref={dialog} aria-labelledby="application-details-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <span className="application-details__icon"><SquareTerminal size={23} aria-hidden="true" /></span>
      <p className="application-details__eyebrow">Confirmar instalación</p>
      <h2 id="application-details-title">Instalar {app.name}</h2>
      <p className="application-details__description">{app.description || "Esta aplicación aún no tiene descripción."}</p>
      <div className="application-details__app">
        <ApplicationIcon imageUrl={app.image_url} />
        <div><strong>{app.name}</strong><code>{app.slug}</code></div>
        <Check className="application-details__check" size={14} aria-hidden="true" />
      </div>
      <p className="application-details__note">
        {selected ? <Check size={15} aria-hidden="true" /> : <Info size={15} aria-hidden="true" />}
        {selected ? "Esta aplicación ya está en tu selección." : "Al continuar, la aplicación se añadirá a tu selección."}
      </p>
      <div className="application-details__actions">
        <button type="button" ref={cancel} onClick={onClose}>Cancelar</button>
        <button type="button" onClick={() => { onToggle(); onClose(); }}>
          <Download size={16} aria-hidden="true" /> {selected ? "Quitar de la selección" : "Continuar"}
        </button>
      </div>
    </dialog>
  );
}
