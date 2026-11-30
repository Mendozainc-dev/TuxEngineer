import Header from "../components/Header";
import InstallationTerminal from "../components/InstallationTerminal";
import Catalog from "../screens/Catalog";
import "../styles/global.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Catalog />
        <InstallationTerminal />
      </main>
    </>
  );
}
