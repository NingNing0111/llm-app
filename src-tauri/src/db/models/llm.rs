use chrono::{DateTime, Utc};
use serde::{Serialize, Deserialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct LLMChannel {
    /// 渠道ID
    pub id: String,
    /// 图标
    pub icon: Option<String>,
    /// 渠道名称
    pub name: String,
    /// 渠道类型
    pub channel_type: LLMType,
    /// 渠道描述
    pub description: Option<String>,

    /// API Key 或 Token（可选，加密存储）
    pub api_key: Option<String>,
    pub base_url: Option<String>,
    /// 是否启用
    pub enabled: bool,
    /// 创建时间
    pub created_at: DateTime<Utc>,
    /// 更新时间
    pub updated_at: DateTime<Utc>,
    /// 默认模型名称（例如 "gpt-4"）
    pub default_model: String,
    /// 支持的模型列表
    pub support_model: Vec<String>
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub enum LLMType {
    OpenAi
}