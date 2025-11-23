import { db } from './config'
import { sql } from 'drizzle-orm'
import fs from 'fs'
import path from 'path'

export async function initializeDatabase() {
  try {
    // 确保数据目录存在
    const dataDir = path.join(process.cwd(), 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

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
      CREATE INDEX IF NOT EXISTS idx_divination_created ON divination_results(created_at DESC)
    `)

    await db.run(sql`
      CREATE INDEX IF NOT EXISTS idx_history_created ON divination_history(created_at DESC)
    `)

    console.log('✅ 数据库初始化成功')
    return true
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error)
    throw error
  }
}
