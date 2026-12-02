import { useEffect, useState } from "react";
import Header from "../components/Header";
import InstallationTerminal from "../components/InstallationTerminal";
import Sidebar from "../components/Sidebar";
import Catalog from "../screens/Catalog";
import Information from "../screens/Information";
import { getCareers } from "../api/catalog";
import type { Career } from "../types/catalog";
import "../styles/global.css";

export default function App() {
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
          {showInformation ? <Information /> : <Catalog key={career?.id} career={career} />}
          <InstallationTerminal />
        </main>
      </div>
    </>
  );
}
