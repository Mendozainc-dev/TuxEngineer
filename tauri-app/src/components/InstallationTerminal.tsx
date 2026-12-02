import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import { FitAddon } from "@xterm/addon-fit";
import { Terminal } from "@xterm/xterm";
import { TerminalSquare } from "lucide-react";
import { version } from "../../src-tauri/tauri.conf.json";
import { startInstallationTerminal } from "../api/installation";
import "@xterm/xterm/css/xterm.css";
import "./InstallationTerminal.css";

export interface TerminalOutput {
  write: (message: string) => void;
}

export default function InstallationTerminal({ ref, yellowTheme }: {
  ref: React.Ref<TerminalOutput>;
  yellowTheme: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<Terminal | null>(null);
  useImperativeHandle(ref, () => ({ write: (message) => instance.current?.write(message) }), []);
  const [status, setStatus] = useState("Inicializando");

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const terminal = new Terminal({
      convertEol: true,
      disableStdin: true,
      cursorInactiveStyle: "none",
      fontFamily: '"Space Mono", ui-monospace, monospace',
      fontSize: 12,
      scrollback: 1000,
      theme: { background: "#10110e", foreground: "#e2e3dc" },
    });
    const fit = new FitAddon();
    terminal.loadAddon(fit);
    terminal.open(element);
    instance.current = terminal;
    fit.fit();
    terminal.writeln(`Versión ${version} · Creador: Mendozainc`);

    const observer = new ResizeObserver(() => fit.fit());
    observer.observe(element);

    let active = true;
    if (isTauri()) {
      void startInstallationTerminal((message) => {
        if (active) terminal.write(message);
      }).then(
        () => { if (active) setStatus("Lista"); },
        () => {
          if (!active) return;
          terminal.writeln("No se pudo conectar con la terminal de Tauri.");
          setStatus("No disponible");
        },
      );
    } else {
      terminal.writeln("La salida de Rust está disponible en la aplicación de escritorio.");
      setStatus("Vista previa");
    }

    return () => {
      active = false;
      observer.disconnect();
      instance.current = null;
      terminal.dispose();
    };
  }, []);

  useEffect(() => {
    if (!instance.current) return;
    instance.current.options.theme = yellowTheme
      ? { background: "#fff2a8", foreground: "#211d0f", selectionBackground: "#e4c446" }
      : { background: "#10110e", foreground: "#e2e3dc" };
  }, [yellowTheme]);

  return (
    <section className="installation-terminal" aria-labelledby="installation-terminal-title">
      <header className="installation-terminal__heading">
        <h2 id="installation-terminal-title"><TerminalSquare size={15} aria-hidden="true" /> Terminal de instalación</h2>
        <span className="installation-terminal__status" role="status">{status}</span>
      </header>
      <div className="installation-terminal__screen" ref={host} />
    </section>
  );
}
