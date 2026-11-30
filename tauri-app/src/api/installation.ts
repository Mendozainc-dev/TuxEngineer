import { Channel, invoke } from "@tauri-apps/api/core";

export function startInstallationTerminal(onOutput: (message: string) => void) {
  const output = new Channel<string>(onOutput);
  return invoke<void>("start_installation_terminal", { output });
}
