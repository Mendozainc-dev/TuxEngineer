import { useLayoutEffect, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { Check, Download, Info, SquareTerminal } from "lucide-react";
import type { CatalogApplication } from "../../types/catalog";
import ApplicationIcon from "./ApplicationIcon";
import "./ApplicationDetails.css";

export default function ApplicationDetails({ app, selected, onClose, onToggle, onInstall }: {
  app: CatalogApplication;
  selected: boolean;
  onClose: () => void;
  onToggle: () => void;
  onInstall: (id: string, configureFlathub: boolean) => Promise<string>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  const installers = app.installers.filter(({ method }) => method === "flatpak");
  const [installerId, setInstallerId] = useState(installers[0]?.id ?? "");
  const [phase, setPhase] = useState<"idle" | "running" | "done" | "failed" | "flathub-required">("idle");
  const [message, setMessage] = useState("");

  async function install() {
    if (!installerId || phase === "running" || phase === "done") return;
    const configureFlathub = phase === "flathub-required";
    setPhase("running");
    setMessage("");
    try {
      setMessage(await onInstall(installerId, configureFlathub));
      setPhase("done");
    } catch (error) {
      if (error === "flathub_required") {
        setMessage("Falta Flathub. Puedes añadir el repositorio oficial para tu usuario y continuar con la instalación.");
        setPhase("flathub-required");
        return;
      }
      setMessage(typeof error === "string" ? error : error instanceof Error ? error.message : "No se pudo iniciar la instalación.");
      setPhase("failed");
    }
  }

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
      onCancel={(event) => { event.preventDefault(); if (phase !== "running") onClose(); }}>
      <span className="application-details__icon"><SquareTerminal size={23} aria-hidden="true" /></span>
      <p className="application-details__eyebrow">Confirmar instalación</p>
      <h2 id="application-details-title">Instalar {app.name}</h2>
      <p className="application-details__description">{app.description || "Esta aplicación aún no tiene descripción."}</p>
      <div className="application-details__app">
        <ApplicationIcon imageUrl={app.image_url} />
        <div><strong>{app.name}</strong><code>{app.slug}</code></div>
        <Check className="application-details__check" size={14} aria-hidden="true" />
      </div>
      {installers.length > 0 && (
        <label className="application-details__method">
          Instalador Flatpak
          <select value={installerId} disabled={phase === "running" || phase === "done"}
            onChange={(event) => { setInstallerId(event.target.value); setPhase("idle"); setMessage(""); }}>
            {installers.map(({ id, package_identifier }) => <option key={id} value={id}>{package_identifier}</option>)}
          </select>
        </label>
      )}
      <p className="application-details__note" role={phase === "failed" ? "alert" : "status"}>
        {phase === "done" ? <Check size={15} aria-hidden="true" /> : <Info size={15} aria-hidden="true" />}
        {phase === "running" ? "Instalando. La salida se está registrando en la terminal." : message ||
          (!installers.length ? "Esta aplicación todavía no tiene un instalador Flatpak aprobado."
            : !isTauri() ? "Abre TuxEngineer en el escritorio para instalar."
              : "La instalación usa Flathub para el usuario actual.")}
      </p>
      <div className="application-details__actions">
        <button type="button" ref={cancel} onClick={onClose}>
          {phase === "running" ? "Ver terminal" : phase === "done" ? "Cerrar" : "Cancelar"}
        </button>
        {phase !== "done" && <button type="button" disabled={phase === "running"} onClick={() => { onToggle(); onClose(); }}>
          {selected ? "Quitar de la selección" : "Añadir a la selección"}
        </button>}
        {installerId && isTauri() && phase !== "done" && (
          <button type="button" disabled={phase === "running"} onClick={() => void install()}>
            <Download size={16} aria-hidden="true" /> {phase === "running" ? "Instalando…" : phase === "flathub-required" ? "Configurar Flathub e instalar"
              : phase === "failed" ? "Reintentar" : "Instalar"}
          </button>
        )}
      </div>
    </dialog>
  );
}
