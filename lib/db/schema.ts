import { sqliteTable, text, integer, real, primaryKey } from 'drizzle-orm/sqlite-core'

// 占卜结果表
export const divinationResults = sqliteTable('divination_results', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  type: text('type').notNull(), // 'astrology', 'tarot', 'bazi', 'yijing'
  userId: text('user_id'), // 可选的用户ID
  inputData: text('input_data').notNull(), // JSON 格式的输入数据
  resultData: text('result_data').notNull(), // JSON 格式的结果数据
  createdAt: integer('created_at').notNull(), // 时间戳
  updatedAt: integer('updated_at').notNull(), // 时间戳
})

// 用户偏好表
export const userPreferences = sqliteTable('user_preferences', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: text('user_id').notNull().unique(),
  theme: text('theme').default('dark'), // 'dark' 或 'light'
  language: text('language').default('zh'), // 'zh' 或 'en'
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
})

// 占卜历史表（用于快速查询）
export const divinationHistory = sqliteTable('divination_history', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  resultId: integer('result_id').notNull(),
  type: text('type').notNull(),
  summary: text('summary'), // 简要摘要
  createdAt: integer('created_at').notNull(),
})
