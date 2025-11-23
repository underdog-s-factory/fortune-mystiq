import { drizzle } from 'drizzle-orm/better-sqlite3'
import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

// 创建数据库文件路径
const dbDir = path.join(process.cwd(), 'data')
const dbPath = path.join(dbDir, 'fortune.db')

// 确保数据目录存在
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true })
}

// 创建数据库连接
const sqlite = new Database(dbPath)
sqlite.pragma('journal_mode = WAL')

export const db = drizzle(sqlite)
export const sqliteDb = sqlite
