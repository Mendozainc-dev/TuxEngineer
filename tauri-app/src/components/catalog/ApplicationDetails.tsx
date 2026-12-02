import { useLayoutEffect, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { Check, Download, Info, SquareTerminal, Trash2 } from "lucide-react";
import type { CatalogApplication } from "../../types/catalog";
import ApplicationIcon from "./ApplicationIcon";
import "./ApplicationDetails.css";

export default function ApplicationDetails({ app, selected, onClose, onToggle, onInstall, onUninstall, installed, installedForUser }: {
  app: CatalogApplication;
  selected: boolean;
  onClose: () => void;
  onToggle: () => void;
  installed: ReadonlySet<string>;
  installedForUser: ReadonlySet<string>;
  onUninstall: (id: string) => Promise<string>;
  onInstall: (id: string, configureFlathub: boolean) => Promise<string>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  const installers = app.installers.filter(({ method }) => method === "flatpak");
  const [installerId, setInstallerId] = useState(installers[0]?.id ?? "");
  const [phase, setPhase] = useState<"idle" | "running" | "done" | "failed" | "flathub-required">("idle");
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [removing, setRemoving] = useState(false);
  const chosen = installers.find(({ id }) => id === installerId);
  const alreadyInstalled = Boolean(chosen && installed.has(chosen.package_identifier));
  const canUninstall = Boolean(chosen && installedForUser.has(chosen.package_identifier));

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

  async function uninstall() {
    if (!chosen || !canUninstall || phase === "running") return;
    setConfirming(false);
    setRemoving(true);
    setPhase("running");
    setMessage("");
    try {
      setMessage(await onUninstall(chosen.id));
      setPhase("done");
    } catch (error) {
      setMessage(typeof error === "string" ? error : error instanceof Error ? error.message : "No se pudo desinstalar la aplicación.");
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
            onChange={(event) => { setInstallerId(event.target.value); setPhase("idle"); setMessage(""); setConfirming(false); setRemoving(false); }}>
            {installers.map(({ id, package_identifier }) => <option key={id} value={id}>{package_identifier}</option>)}
          </select>
        </label>
      )}
      <p className="application-details__note" role={phase === "failed" ? "alert" : "status"}>
        {phase === "done" ? <Check size={15} aria-hidden="true" /> : <Info size={15} aria-hidden="true" />}
        {phase === "running" ? (removing ? "Desinstalando. Consulta la salida en la terminal." : "Instalando. La salida se está registrando en la terminal.") : message ||
          (!installers.length ? "Esta aplicación todavía no tiene un instalador Flatpak aprobado."
            : !isTauri() ? "Abre TuxEngineer en el escritorio para instalar."
              : canUninstall ? "El paquete está instalado para tu usuario."
                : alreadyInstalled ? "El paquete está instalado fuera de tu instalación de usuario."
                  : "La instalación usa Flathub para el usuario actual.")}
      </p>
      {confirming && <p className="application-details__confirm" role="status">
        Se quitará {app.name} para tu usuario. Se conservarán los datos de la aplicación.
      </p>}
      <div className="application-details__actions">
        <button type="button" ref={cancel} onClick={() => confirming ? setConfirming(false) : onClose()}>
          {phase === "running" ? "Ver terminal" : phase === "done" ? "Cerrar" : "Cancelar"}
        </button>
        {phase !== "done" && !confirming && <button type="button" disabled={phase === "running"} onClick={() => { onToggle(); onClose(); }}>
          {selected ? "Quitar de la selección" : "Añadir a la selección"}
        </button>}
        {alreadyInstalled && phase !== "done" && phase !== "running" && (
          <button className="application-details__remove" type="button" disabled={!canUninstall}
            onClick={() => confirming ? void uninstall() : setConfirming(true)}>
            <Trash2 size={16} aria-hidden="true" /> {confirming ? "Confirmar desinstalación" : "Desinstalar"}
          </button>
        )}
        {installerId && isTauri() && !alreadyInstalled && !confirming && !removing && phase !== "done" && (
          <button type="button" disabled={phase === "running"} onClick={() => void install()}>
            <Download size={16} aria-hidden="true" /> {phase === "running" ? "Instalando…" : phase === "flathub-required" ? "Configurar Flathub e instalar"
              : phase === "failed" ? "Reintentar" : "Instalar"}
          </button>
        )}
      </div>
    </dialog>
  );
}
