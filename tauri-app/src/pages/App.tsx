import { useState } from "react";
import Header from "../components/Header";
import InstallationTerminal from "../components/InstallationTerminal";
import Sidebar, { type CareerName } from "../components/Sidebar";
import Catalog from "../screens/Catalog";
import "../styles/global.css";

export default function App() {
  const [career, setCareer] = useState<CareerName>("Software");

  return (
    <>
      <Header />
      <div className="app-workspace">
        <Sidebar selected={career} onSelect={setCareer} />
        <main>
          <Catalog career={career} />
          <InstallationTerminal />
        </main>
      </div>
    </>
  );
}
