use chrono::{Utc, DateTime};
use rusqlite::{params, named_params};
use uuid::Uuid;

use crate::db::{connection::get_connection, models::llm::{LLMChannel, LLMType}};

/// 初始化表（如果不存在）
pub fn init_table() {
    let conn = get_connection();
    conn.execute_batch(
        r#"
        CREATE TABLE IF NOT EXISTS llm_channel (
            id TEXT PRIMARY KEY,
            icon TEXT,
            name TEXT NOT NULL,
            channel_type TEXT NOT NULL,
            description TEXT,
            api_key TEXT,
            base_url TEXT,
            enabled INTEGER NOT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            default_model TEXT NOT NULL,
            support_model TEXT NOT NULL
        );
        "#,
    ).expect("Failed to create llm_channel table");
}

/// 将 Vec<String> 序列化为 JSON
fn serialize_vec(vec: &Vec<String>) -> String {
    serde_json::to_string(vec).unwrap()
}

/// 将 JSON 反序列化为 Vec<String>
fn deserialize_vec(text: &str) -> Vec<String> {
    serde_json::from_str(text).unwrap_or_default()
}

/// 创建一个新的渠道
pub fn create(mut channel: LLMChannel) -> anyhow::Result<String> {
    let conn = get_connection();

    if channel.id.is_empty() {
        channel.id = Uuid::new_v4().to_string();
    }

    channel.created_at = Utc::now();
    channel.updated_at = Utc::now();

    conn.execute(
        r#"
        INSERT INTO llm_channel (
            id, icon, name, channel_type, description,
            api_key, base_url, enabled,
            created_at, updated_at,
            default_model, support_model
        ) 
        VALUES (
            :id, :icon, :name, :channel_type, :description,
            :api_key, :base_url, :enabled,
            :created_at, :updated_at,
            :default_model, :support_model
        )
        "#,
        named_params! {
            ":id": channel.id,
            ":icon": channel.icon,
            ":name": channel.name,
            ":channel_type": format!("{:?}", channel.channel_type),
            ":description": channel.description,
            ":api_key": channel.api_key,
            ":base_url": channel.base_url,
            ":enabled": channel.enabled as i32,
            ":created_at": channel.created_at.to_rfc3339(),
            ":updated_at": channel.updated_at.to_rfc3339(),
            ":default_model": channel.default_model,
            ":support_model": serialize_vec(&channel.support_model),
        },
    )?;

    Ok(channel.id.clone())
}

/// 根据 ID 获取渠道
pub fn get_by_id(id: &str) -> anyhow::Result<Option<LLMChannel>> {
    let conn = get_connection();
    let mut stmt = conn.prepare(
        r#"SELECT id, icon, name, channel_type, description,
                  api_key, base_url, enabled,
                  created_at, updated_at,
                  default_model, support_model
           FROM llm_channel WHERE id = ?1"#
    )?;

    let result = stmt.query_row([id], |row| {
        Ok(LLMChannel {
            id: row.get(0)?,
            icon: row.get(1)?,
            name: row.get(2)?,
            channel_type: match row.get::<_, String>(3)?.as_str() {
                "OPEN_AI" => LLMType::OpenAi,
                _ => LLMType::OpenAi,
            },
            description: row.get(4)?,
            api_key: row.get(5)?,
            base_url: row.get(6)?,
            enabled: row.get::<_, i32>(7)? == 1,
            created_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(8)?)
                .unwrap()
                .with_timezone(&Utc),
            updated_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?)
                .unwrap()
                .with_timezone(&Utc),
            default_model: row.get(10)?,
            support_model: deserialize_vec(&row.get::<_, String>(11)?),
        })
    });

    // 把 QueryReturnedNoRows 转成 Ok(None)
    match result {
        Ok(channel) => Ok(Some(channel)),
        Err(rusqlite::Error::QueryReturnedNoRows) => Ok(None),
        Err(e) => Err(e.into()), // 其它错误转为 anyhow::Error
    }
}

/// 获取所有渠道
pub fn list_all() -> anyhow::Result<Vec<LLMChannel>> {
    let conn = get_connection();
    let mut stmt = conn.prepare(
        r#"SELECT id, icon, name, channel_type, description,
                  api_key, base_url, enabled,
                  created_at, updated_at,
                  default_model, support_model
           FROM llm_channel"#
    )?;

    let rows = stmt.query_map([], |row| {
        Ok(LLMChannel {
            id: row.get(0)?,
            icon: row.get(1)?,
            name: row.get(2)?,
            channel_type: match row.get::<_, String>(3)?.as_str() {
                "OPEN_AI" => LLMType::OpenAi,
                _ => LLMType::OpenAi,
            },
            description: row.get(4)?,
            api_key: row.get(5)?,
            base_url: row.get(6)?,
            enabled: row.get::<_, i32>(7)? == 1,
            created_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(8)?).unwrap().with_timezone(&Utc),
            updated_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?).unwrap().with_timezone(&Utc),
            default_model: row.get(10)?,
            support_model: deserialize_vec(&row.get::<_, String>(11)?),
        })
    })?;

    Ok(rows.filter_map(|r| r.ok()).collect())
}

/// 更新渠道
pub fn update(channel: &LLMChannel) -> anyhow::Result<()> {
    let conn = get_connection();

    conn.execute(
        r#"
        UPDATE llm_channel SET
            icon = :icon,
            name = :name,
            channel_type = :channel_type,
            description = :description,
            api_key = :api_key,
            base_url = :base_url,
            enabled = :enabled,
            updated_at = :updated_at,
            default_model = :default_model,
            support_model = :support_model
        WHERE id = :id
        "#,
        named_params! {
            ":id": channel.id,
            ":icon": channel.icon,
            ":name": channel.name,
            ":channel_type": format!("{:?}", channel.channel_type),
            ":description": channel.description,
            ":api_key": channel.api_key,
            ":base_url": channel.base_url,
            ":enabled": channel.enabled as i32,
            ":updated_at": Utc::now().to_rfc3339(),
            ":default_model": channel.default_model,
            ":support_model": serialize_vec(&channel.support_model),
        },
    )?;

    Ok(())
}

/// 删除渠道（根据 ID）
pub fn delete(id: &str) -> anyhow::Result<()> {
    let conn = get_connection();
    conn.execute("DELETE FROM llm_channel WHERE id = ?1", params![id])?;
    Ok(())
}


/// 根据模型名称返回任意一个 启用的渠道（enabled true）
pub fn get_llm_channel_by_model(model: &str) -> anyhow::Result<LLMChannel> {
    // 先获取所有启用的渠道 数据量小 性能可以忽略
    let channels = enable_llm_channel()?;

    // 过滤支持指定模型的渠道
    let filtered: Vec<LLMChannel> = channels
        .into_iter()
        .filter(|ch| ch.support_model.iter().any(|m| m == model))
        .collect();

    // 取第一个，如果没有匹配则返回错误
    filtered
        .into_iter()
        .next()
        .ok_or_else(|| anyhow::anyhow!("没有找到支持模型 '{}' 的启用渠道", model))
}


/// 返回所有启用的渠道
pub fn enable_llm_channel() -> anyhow::Result<Vec<LLMChannel>> {
    let conn = get_connection();
    let mut stmt = conn.prepare(
        r#"SELECT id, icon, name, channel_type, description,
                  api_key, base_url, enabled,
                  created_at, updated_at,
                  default_model, support_model
           FROM llm_channel
           WHERE enabled = 1
           "#
    )?;

    let rows = stmt.query_map([], |row| {
        Ok(LLMChannel {
            id: row.get(0)?,
            icon: row.get(1)?,
            name: row.get(2)?,
            channel_type: match row.get::<_, String>(3)?.as_str() {
                "OPEN_AI" => LLMType::OpenAi,
                _ => LLMType::OpenAi,
            },
            description: row.get(4)?,
            api_key: row.get(5)?,
            base_url: row.get(6)?,
            enabled: row.get::<_, i32>(7)? == 1,
            created_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(8)?).unwrap().with_timezone(&Utc),
            updated_at: DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?).unwrap().with_timezone(&Utc),
            default_model: row.get(10)?,
            support_model: deserialize_vec(&row.get::<_, String>(11)?),
        })
    })?;

    Ok(rows.filter_map(|r| r.ok()).collect())
}
