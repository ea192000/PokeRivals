// Android only, through the Kotlin part in android/SystemPlugin.kt (android.py copies it into the generated project):
// hides the system bars, makes Back the game's Escape, keeps the screen on, and picks and deletes the game's data chosen
// by hand (data.rs)
use serde::Deserialize;
use tauri::plugin::{Builder, PluginHandle, TauriPlugin};
use tauri::{Manager, Runtime};

struct System<R: Runtime>(PluginHandle<R>);

pub fn init<R: Runtime>() -> TauriPlugin<R> {
    Builder::new("system")
        .setup(|app, api| {
            let handle = api.register_android_plugin("xyz.pokerivals.local", "SystemPlugin")?;
            app.manage(System(handle));
            Ok(())
        })
        .build()
}

#[derive(Deserialize)]
struct Picked {
    uri: String,
}

// Android's file picker: the chosen file's address (content://), None if cancelled
pub async fn pick<R: Runtime>(app: &tauri::AppHandle<R>) -> Result<Option<String>, String> {
    let system = app.try_state::<System<R>>().ok_or_else(|| "noDisponible".to_string())?;
    let picked: Picked = system.0.run_mobile_plugin_async("pickFile", ()).await.map_err(|e| e.to_string())?;
    Ok(Some(picked.uri).filter(|u| !u.is_empty()))
}

// Whether the screen stays on by itself (a battle, a download)
pub async fn keep_awake<R: Runtime>(app: &tauri::AppHandle<R>, on: bool) {
    if let Some(system) = app.try_state::<System<R>>() {
        let _ = system.0.run_mobile_plugin_async::<serde_json::Value>("keepAwake", serde_json::json!({ "on": on })).await;
    }
}

// Deletes a file chosen with pick (if Android does not let it, it stays)
pub fn delete<R: Runtime>(app: &tauri::AppHandle<R>, uri: &str) {
    if let Some(system) = app.try_state::<System<R>>() {
        let _ = system.0.run_mobile_plugin::<serde_json::Value>("deleteFile", serde_json::json!({ "uri": uri }));
    }
}
