use serde::{Serialize, Deserialize};


pub mod llm_channel;


#[derive(Debug, Serialize, Deserialize)]
pub enum CommandStatus {
    Success,
    Error,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CommandResult<T> {
    pub status: CommandStatus,
    pub message: String,
    pub data: Option<T>,
}

impl<T> CommandResult<T> {
    pub fn success(data: T, message: impl Into<String>) -> Self {
        CommandResult {
            status: CommandStatus::Success,
            message: message.into(),
            data: Some(data),
        }
    }

    pub fn error_with_message(message: impl Into<String>) -> Self {
        CommandResult {
            status: CommandStatus::Error,
            message: message.into(),
            data: None,
        }
    }

    pub fn error(e: anyhow::Error) -> Self {
        CommandResult { status: CommandStatus::Error, message: format!("添加失败: {}", e), data: None }
    }
}