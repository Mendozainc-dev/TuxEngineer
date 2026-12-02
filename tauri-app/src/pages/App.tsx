import { useEffect, useRef, useState } from "react";
import { isTauri } from "@tauri-apps/api/core";
import Header from "../components/Header";
import { getInstalledFlatpakApplications, installFlatpak, uninstallFlatpak } from "../api/installation";
import InstallationTerminal, { type TerminalOutput } from "../components/InstallationTerminal";
import Sidebar from "../components/Sidebar";
import Catalog from "../screens/Catalog";
import Information from "../screens/Information";
import { getCareers } from "../api/catalog";
import type { Career } from "../types/catalog";
import "../styles/global.css";

export default function App() {
  const terminal = useRef<TerminalOutput>(null);
  const [installed, setInstalled] = useState<ReadonlySet<string>>(() => new Set());
  const [installedForUser, setInstalledForUser] = useState<ReadonlySet<string>>(() => new Set());
  const [installationRevision, setInstallationRevision] = useState(0);
  const [careers, setCareers] = useState<Career[] | null>(null);
  const [selectedId, setSelectedId] = useState<string>();
  const [showInformation, setShowInformation] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getCareers(controller.signal).then(
      (data) => { if (!controller.signal.aborted) setCareers(data); },
      (failure: Error) => { if (!controller.signal.aborted) setError(failure.message); },
    );
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    if (!isTauri()) return;
    let active = true;
    const refresh = () => setInstallationRevision((value) => value + 1);
    window.addEventListener("focus", refresh);
    void getInstalledFlatpakApplications().then(
      ({ all, user }) => {
        if (!active) return;
        setInstalled(new Set(all));
        setInstalledForUser(new Set(user));
      },
      () => {
        if (!active) return;
        setInstalled(new Set());
        setInstalledForUser(new Set());
      },
    );
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, [installationRevision]);

  const career = careers?.find(({ id }) => id === selectedId)
    ?? careers?.find(({ slug }) => slug === "ingenieria-en-software")
    ?? careers?.[0];

  return (
    <>
      <Header />
      <div className="app-workspace">
        <Sidebar careers={careers} selected={showInformation ? undefined : career?.id} error={error}
          showInformation={showInformation} onInformation={() => setShowInformation(true)}
          onSelect={(id) => { setSelectedId(id); setShowInformation(false); }}
          onRetry={() => { setError(""); setAttempt((value) => value + 1); }} />
        <main>
          {showInformation ? <Information /> : <Catalog key={career?.id} career={career} installed={installed} installedForUser={installedForUser}
            onInstall={async (id, configureFlathub) => {
              try {
                return await installFlatpak(id, configureFlathub, (message) => terminal.current?.write(message));
              } finally {
                setInstallationRevision((value) => value + 1);
              }
            }}
            onUninstall={async (id) => {
              try {
                return await uninstallFlatpak(id, (message) => terminal.current?.write(message));
              } finally {
                setInstallationRevision((value) => value + 1);
              }
            }} />}
          <InstallationTerminal ref={terminal} />
        </main>
      </div>
    </>
  );
}
