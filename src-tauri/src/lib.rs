// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
pub mod commands;
pub mod db;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            commands::llm_channel::add_llm_channel,
            commands::llm_channel::del_llm_channel,
            commands::llm_channel::update_llm_channel,
            commands::llm_channel::list_llm_channel,
            commands::llm_channel::get_llm_channel_by_id,
            commands::llm_channel::enable_list_llm_channel,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
