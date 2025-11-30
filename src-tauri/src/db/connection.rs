use r2d2::{Pool, PooledConnection};
use r2d2_sqlite::SqliteConnectionManager;  
use lazy_static::lazy_static;
use std::path::Path;

pub type SqlitePool = Pool<SqliteConnectionManager>;
pub type SqlitePooledConn = PooledConnection<SqliteConnectionManager>;

// 数据库连接池配置
lazy_static! {
    static ref SQLITE_POOL: SqlitePool = {
        let manager = SqliteConnectionManager::file(Path::new("chat.db"));
        Pool::builder()
            .max_size(15)
            .build(manager)
            .expect("Failed to create SQLite connection pool")
    };
}

pub fn get_connection() -> SqlitePooledConn {
    SQLITE_POOL.get().expect("Failed to get SQLite connection")
}
