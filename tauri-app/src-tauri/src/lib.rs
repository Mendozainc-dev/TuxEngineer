mod commands;
mod installers;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            commands::installation::start_installation_terminal,
            commands::installation::install_flatpak,
            commands::installation::uninstall_flatpak,
            commands::installation::installed_flatpak_applications
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
