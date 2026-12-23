// Android only: opens Android's installer with a downloaded APK, through the Kotlin part in android/InstallerPlugin.kt
// (android.py copies it into the generated project). update.rs calls it when updating from the new version notice.
use std::path::Path;
use tauri::plugin::{Builder, PluginHandle, TauriPlugin};
use tauri::{Manager, Runtime};

struct Installer<R: Runtime>(PluginHandle<R>);

pub fn init<R: Runtime>() -> TauriPlugin<R> {
    Builder::new("installer")
        .setup(|app, api| {
            let handle = api.register_android_plugin("xyz.pokerivals.local", "InstallerPlugin")?;
            app.manage(Installer(handle));
            Ok(())
        })
        .build()
}

pub fn open<R: Runtime>(app: &tauri::AppHandle<R>, apk: &Path) -> Result<(), String> {
    let installer = app.try_state::<Installer<R>>().ok_or_else(|| "noDisponible".to_string())?;
    installer
        .0
        .run_mobile_plugin::<serde_json::Value>("install", serde_json::json!({ "path": apk.to_string_lossy() }))
        .map(|_| ())
        .map_err(|e| e.to_string())
}
