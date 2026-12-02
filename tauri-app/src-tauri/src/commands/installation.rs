use tauri::ipc::Channel;

#[tauri::command]
pub(crate) fn start_installation_terminal(output: Channel<String>) -> tauri::Result<()> {
    output.send("Esperando una selección de aplicaciones.\n".into())
}

use serde::{Deserialize, Serialize};
use std::{sync::Mutex, time::Duration};

static INSTALLATION: Mutex<()> = Mutex::new(());

#[derive(Deserialize)]
struct ApprovedInstaller {
    package_identifier: String,
}

#[tauri::command]
pub(crate) async fn install_flatpak(
    installer_id: String,
    publishable_key: String,
    configure_flathub: bool,
    output: Channel<String>,
) -> Result<String, String> {
    run_operation(
        installer_id,
        publishable_key,
        output,
        move |package, output| {
            crate::installers::flatpak::install(package, configure_flathub, output)
        },
    )
    .await
}

#[tauri::command]
pub(crate) async fn uninstall_flatpak(
    installer_id: String,
    publishable_key: String,
    output: Channel<String>,
) -> Result<String, String> {
    run_operation(
        installer_id,
        publishable_key,
        output,
        crate::installers::flatpak::uninstall,
    )
    .await
}

async fn run_operation(
    installer_id: String,
    publishable_key: String,
    output: Channel<String>,
    operation: impl FnOnce(&str, &Channel<String>) -> Result<String, String> + Send + 'static,
) -> Result<String, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let result = (|| {
            let _guard = INSTALLATION
                .try_lock()
                .map_err(|_| "Ya hay una operación de Flatpak en curso.".to_owned())?;
            let url = installer_url(&installer_id)?;
            if !publishable_key.starts_with("sb_publishable_") || publishable_key.len() > 200 {
                return Err("Falta configurar la clave pública del catálogo.".into());
            }

            let client = reqwest::blocking::Client::builder()
                .timeout(Duration::from_secs(12))
                .redirect(reqwest::redirect::Policy::none())
                .build()
                .map_err(|_| "No se pudo preparar la consulta del catálogo.".to_owned())?;
            let _ = output.send("Verificando el instalador aprobado…\n".into());
            let installers = client
                .get(url)
                .header("apikey", publishable_key)
                .send()
                .and_then(|reply| reply.error_for_status())
                .and_then(|reply| reply.json::<Vec<ApprovedInstaller>>())
                .map_err(|_| "No se pudo verificar el instalador en el catálogo.".to_owned())?;
            let installer = installers
                .first()
                .ok_or("El instalador Flatpak no está aprobado o ya no está disponible.")?;
            operation(&installer.package_identifier, &output)
        })();
        let message = result.as_ref().unwrap_or_else(|error| error);
        let message = if message == crate::installers::flatpak::FLATHUB_REQUIRED {
            "Flathub aún no está configurado para el usuario actual."
        } else {
            message
        };
        let _ = output.send(format!("{message}\n"));
        result
    })
    .await
    .map_err(|_| "Se interrumpió la operación de Flatpak.".to_owned())?
}

fn installer_url(id: &str) -> Result<reqwest::Url, String> {
    if id.len() != 36
        || !id.bytes().enumerate().all(|(position, byte)| {
            if matches!(position, 8 | 13 | 18 | 23) {
                byte == b'-'
            } else {
                byte.is_ascii_hexdigit()
            }
        })
    {
        return Err("El identificador del instalador no es válido.".into());
    }

    let mut url =
        reqwest::Url::parse("https://esqczajdqcdbkycsijgd.supabase.co/rest/v1/installers")
            .expect("fixed catalog URL");
    url.query_pairs_mut()
        .append_pair("id", &format!("eq.{id}"))
        .append_pair("method", "eq.flatpak")
        .append_pair("approved_at", "not.is.null")
        .append_pair("select", "package_identifier")
        .append_pair("limit", "1");
    Ok(url)
}

#[derive(Serialize)]
pub(crate) struct InstalledApplications {
    all: Vec<String>,
    user: Vec<String>,
}

#[tauri::command]
pub(crate) async fn installed_flatpak_applications() -> Result<InstalledApplications, String> {
    tauri::async_runtime::spawn_blocking(|| {
        Ok(InstalledApplications {
            all: crate::installers::flatpak::installed_applications(false)?,
            user: crate::installers::flatpak::installed_applications(true)?,
        })
    })
    .await
    .map_err(|_| "No se pudo consultar el estado de Flatpak.".to_owned())?
}
