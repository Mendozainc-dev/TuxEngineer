import { Channel, invoke } from "@tauri-apps/api/core";

export function startInstallationTerminal(onOutput: (message: string) => void) {
  const output = new Channel<string>(onOutput);
  return invoke<void>("start_installation_terminal", { output });
}

export function installFlatpak(installerId: string, configureFlathub: boolean, onOutput: (message: string) => void) {
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!publishableKey) return Promise.reject(new Error("Falta configurar la clave pública del catálogo."));
  const output = new Channel<string>(onOutput);
  return invoke<string>("install_flatpak", { installerId, publishableKey, configureFlathub, output });
}

export function uninstallFlatpak(installerId: string, onOutput: (message: string) => void) {
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!publishableKey) return Promise.reject(new Error("Falta configurar la clave pública del catálogo."));
  const output = new Channel<string>(onOutput);
  return invoke<string>("uninstall_flatpak", { installerId, publishableKey, output });
}

export function getInstalledFlatpakApplications() {
  return invoke<{ all: string[]; user: string[] }>("installed_flatpak_applications");
}
