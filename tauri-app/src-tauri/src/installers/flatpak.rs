use std::{
    io::{BufRead, BufReader, Read},
    process::{Command, Stdio},
    thread,
};
use tauri::ipc::Channel;

fn read_flatpak(args: &[&str]) -> Result<String, String> {
    let output = Command::new("flatpak")
        .args(args)
        .output()
        .map_err(|error| {
            if error.kind() == std::io::ErrorKind::NotFound {
                "Flatpak no está instalado en este equipo.".to_owned()
            } else {
                "No se pudo iniciar Flatpak.".to_owned()
            }
        })?;
    if !output.status.success() {
        return Err("Flatpak no pudo consultar el estado del sistema.".into());
    }
    String::from_utf8(output.stdout).map_err(|_| "La respuesta de Flatpak no es válida.".into())
}

pub fn installed_applications(user_only: bool) -> Result<Vec<String>, String> {
    let mut args = vec!["list", "--app", "--columns=application"];
    if user_only {
        args.push("--user");
    }
    let installed = read_flatpak(&args)?;
    Ok(installed
        .lines()
        .map(str::trim)
        .filter(|line| !line.is_empty())
        .map(str::to_owned)
        .collect())
}

fn is_installed(package: &str) -> Result<bool, String> {
    Ok(installed_applications(false)?
        .iter()
        .any(|id| id == package))
}

fn valid_package(package: &str) -> bool {
    let mut parts = package.split('.');
    let valid_part = |part: &str| {
        part.starts_with(|c: char| c.is_ascii_alphabetic() || c == '_')
            && part.chars().all(|c| c.is_ascii_alphanumeric() || c == '_')
    };
    package.len() <= 255
        && parts.next().is_some_and(|part| {
            part.starts_with(|c: char| c.is_ascii_alphabetic()) && valid_part(part)
        })
        && parts.clone().count() >= 2
        && parts.all(valid_part)
}

fn stream(reader: impl Read, output: &Channel<String>) -> std::io::Result<()> {
    let mut reader = BufReader::new(reader);
    let mut line = Vec::new();
    loop {
        line.clear();
        // Bound memory even when the subprocess writes without a newline.
        let mut chunk = reader.by_ref().take(8192);
        if chunk.read_until(b'\n', &mut line)? == 0 {
            return Ok(());
        }
        let message = String::from_utf8_lossy(&line)
            .chars()
            .filter(|character| !character.is_control() || matches!(character, '\n' | '\r' | '\t'))
            .collect::<String>();
        let _ = output.send(message);
    }
}

pub const FLATHUB_REQUIRED: &str = "flathub_required";

fn user_flathub_url(remotes: &str) -> Option<&str> {
    remotes.lines().find_map(|line| {
        let mut columns = line.split_whitespace();
        (columns.next() == Some("flathub")).then(|| columns.next().unwrap_or_default())
    })
}

fn ensure_flathub(configure: bool, output: &Channel<String>) -> Result<(), String> {
    let args = ["remotes", "--user", "--columns=name,url"];
    let mut remotes = read_flatpak(&args)?;
    if user_flathub_url(&remotes).is_none() {
        if !configure {
            return Err(FLATHUB_REQUIRED.into());
        }
        let _ = output.send("Configurando Flathub oficial para el usuario actual…\n".into());
        let result = Command::new("flatpak")
            .args([
                "remote-add",
                "--user",
                "--if-not-exists",
                "--from",
                "flathub",
                "https://dl.flathub.org/repo/flathub.flatpakrepo",
            ])
            .stdin(Stdio::null())
            .output()
            .map_err(|_| "No se pudo iniciar la configuración de Flathub.".to_owned())?;
        if !result.status.success() {
            let _ = stream(result.stderr.as_slice(), output);
            return Err(
                "No se pudo configurar Flathub. Revisa la terminal antes de reintentar.".into(),
            );
        }
        remotes = read_flatpak(&args)?;
    }

    match user_flathub_url(&remotes).map(|url| url.trim_end_matches('/')) {
        Some("https://dl.flathub.org/repo" | "https://flathub.org/repo") => Ok(()),
        Some(_) => {
            Err("Ya existe un remoto llamado flathub con una URL distinta de la oficial.".into())
        }
        None => Err("Flatpak no confirmó la configuración de Flathub.".into()),
    }
}

pub fn install(
    package: &str,
    configure_flathub: bool,
    output: &Channel<String>,
) -> Result<String, String> {
    if !valid_package(package) {
        return Err("El identificador de Flatpak no es válido.".into());
    }
    if is_installed(package)? {
        return Ok("La aplicación ya está instalada.".into());
    }

    ensure_flathub(configure_flathub, output)?;

    let _ = output.send(format!(
        "Instalando {package} desde Flathub para el usuario actual.\n"
    ));
    let status = run_flatpak(
        &[
            "install",
            "--user",
            "--app",
            "--noninteractive",
            "--assumeyes",
            "--",
            "flathub",
            package,
        ],
        output,
    );
    let installed = is_installed(package)?;
    match (status, installed) {
        (Ok(status), true) if status.success() => Ok("Instalación completada y verificada.".into()),
        (_, true) => {
            Ok("Flatpak reportó un problema, pero la aplicación figura como instalada.".into())
        }
        _ => Err(
            "Flatpak no confirmó la instalación. Revisa la terminal antes de reintentar.".into(),
        ),
    }
}

pub fn uninstall(package: &str, output: &Channel<String>) -> Result<String, String> {
    if !valid_package(package) {
        return Err("El identificador de Flatpak no es válido.".into());
    }
    if !installed_applications(true)?.iter().any(|id| id == package) {
        return Err("El paquete no está instalado para el usuario actual.".into());
    }

    let _ = output.send(format!("Desinstalando {package} para el usuario actual.\n"));
    let status = run_flatpak(
        &[
            "uninstall",
            "--user",
            "--app",
            "--noninteractive",
            "--assumeyes",
            "--",
            package,
        ],
        output,
    );
    if installed_applications(true)?.iter().any(|id| id == package) {
        return Err("El paquete sigue instalado para tu usuario. Revisa la terminal.".into());
    }
    match status {
        Ok(status) if status.success() => {
            Ok("Aplicación desinstalada para el usuario actual.".into())
        }
        _ => Ok(
            "Flatpak reportó un problema, pero el paquete ya no figura instalado para tu usuario."
                .into(),
        ),
    }
}

fn run_flatpak(
    args: &[&str],
    output: &Channel<String>,
) -> Result<std::process::ExitStatus, String> {
    let mut child = Command::new("flatpak")
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|_| "No se pudo iniciar la operación de Flatpak.".to_owned())?;

    let stdout = child.stdout.take().expect("stdout configured as piped");
    let stderr = child.stderr.take().expect("stderr configured as piped");
    thread::scope(|scope| {
        let stdout = scope.spawn(|| stream(stdout, output));
        let stderr = scope.spawn(|| stream(stderr, output));
        let status = child.wait();
        let _ = stdout.join();
        let _ = stderr.join();
        status
    })
    .map_err(|_| "No se pudo esperar el resultado de Flatpak.".to_owned())
}

#[cfg(test)]
mod tests {
    use super::{user_flathub_url, valid_package};

    #[test]
    fn finds_only_the_named_remote() {
        assert_eq!(user_flathub_url("flathub-beta https://example.org/"), None);
        assert_eq!(
            user_flathub_url("flathub https://dl.flathub.org/repo/"),
            Some("https://dl.flathub.org/repo/")
        );
        assert_eq!(
            user_flathub_url("flathub https://example.org/"),
            Some("https://example.org/")
        );
    }

    #[test]
    fn validates_catalog_identifiers() {
        assert!(valid_package("com.visualstudio.code"));
        assert!(!valid_package("--user"));
        assert!(!valid_package("com.visualstudio.code;echo"));
        assert!(!valid_package("com.visualstudio.code/stable"));
    }
}
