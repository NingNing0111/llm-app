use crate::{
    commands::CommandResult,
    db::{models::llm::LLMChannel, repository::llm_repo},
};

/// 新增渠道
#[tauri::command]
pub async fn add_llm_channel(llm_channel: LLMChannel) -> CommandResult<String> {
    match llm_repo::create(llm_channel) {
        Ok(id) => CommandResult::success(id, "创建成功"),
        Err(e) => CommandResult::error(e),
    }
}

/// 删除渠道
#[tauri::command]
pub async fn del_llm_channel(id: String) -> CommandResult<()> {
    match llm_repo::delete(&id) {
        Ok(()) => CommandResult::success((), "删除成功"),
        Err(e) => CommandResult::error(e),
    }
}

/// 更新渠道
#[tauri::command]
pub async fn update_llm_channel(llm_channel: LLMChannel) -> CommandResult<()> {
    match llm_repo::update(&llm_channel) {
        Ok(()) => CommandResult::success((), "修改成功"),
        Err(e) => CommandResult::error(e),
    }
}

/// 全部的渠道列表
#[tauri::command]
pub async fn list_llm_channel() -> CommandResult<Vec<LLMChannel>> {
    match llm_repo::list_all() {
        Ok(data) => CommandResult::success(data, "查询成功"),
        Err(e) => CommandResult::error(e),
    }
}

/// 根据渠道id。获取渠道信息
#[tauri::command]
pub async fn get_llm_channel_by_id(id: String) -> CommandResult<Option<LLMChannel>> {
    match llm_repo::get_by_id(&id) {
        Ok(data) => CommandResult::success(data, "查询成功"),
        Err(e) => CommandResult::error(e),
    }
}

/// 获取全部启动的渠道
#[tauri::command]
pub async fn enable_list_llm_channel() -> CommandResult<Vec<LLMChannel>> {
    match llm_repo::enable_llm_channel() {
        Ok(data) => CommandResult::success(data, "查询成功"),
        Err(e) => CommandResult::error(e),
    }
}

