use tauri::ipc::Channel;

#[tauri::command]
pub(crate) fn start_installation_terminal(output: Channel<String>) -> tauri::Result<()> {
    output.send("Esperando una selección de aplicaciones.\n".into())
}
