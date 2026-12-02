import "./Settings.css";

export default function Settings({ yellowTheme, onThemeChange }: {
  yellowTheme: boolean;
  onThemeChange: (enabled: boolean) => void;
}) {
  return (
    <section className="workspace-view settings-screen" aria-labelledby="settings-title">
      <h2 id="settings-title">Configuración</h2>
      <label className="settings-screen__theme">
        <span>Tema amarillo</span>
        <input type="checkbox" role="switch" checked={yellowTheme}
          onChange={(event) => onThemeChange(event.currentTarget.checked)} />
      </label>
    </section>
  );
}
