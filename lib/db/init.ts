import { db } from './config'
import { divinationResults, userPreferences, divinationHistory } from './schema'
import { sql } from 'drizzle-orm'

export async function initializeDatabase() {
  try {
    // 创建表
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS divination_results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        user_id TEXT,
        input_data TEXT NOT NULL,
        result_data TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `)

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS user_preferences (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id TEXT NOT NULL UNIQUE,
        theme TEXT DEFAULT 'dark',
        language TEXT DEFAULT 'zh',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `)

    await db.run(sql`
      CREATE TABLE IF NOT EXISTS divination_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        result_id INTEGER NOT NULL,
        type TEXT NOT NULL,
        summary TEXT,
        created_at INTEGER NOT NULL
      )
    `)

    // 创建索引
    await db.run(sql`
      CREATE INDEX IF NOT EXISTS idx_divination_type ON divination_results(type)
    `)

    await db.run(sql`
      CREATE INDEX IF NOT EXISTS idx_divination_user ON divination_results(user_id)
    `)

    await db.run(sql`
      CREATE INDEX IF NOT EXISTS idx_history_created ON divination_history(created_at)
    `)

    console.log('✅ 数据库初始化成功')
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error)
    throw error
  }
}
