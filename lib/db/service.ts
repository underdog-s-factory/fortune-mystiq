import { db, sqliteDb } from './config'
import { divinationResults } from './schema'
import { sql } from 'drizzle-orm'

export interface DivinationRecord {
  type: string
  userId?: string
  inputData: any
  resultData: any
}

/**
 * 保存占卜结果
 */
export async function saveDivinationResult(record: DivinationRecord) {
  try {
    const now = Date.now()
    
    const result = await db.insert(divinationResults).values({
      type: record.type,
      userId: record.userId || null,
      inputData: JSON.stringify(record.inputData),
      resultData: JSON.stringify(record.resultData),
      createdAt: now,
      updatedAt: now,
    }).returning({ id: divinationResults.id })

    return { success: true, id: result[0].id }
  } catch (error) {
    console.error('保存占卜结果失败:', error)
    throw error
  }
}

/**
 * 获取占卜结果
 */
export async function getDivinationResult(id: number) {
  try {
    const result = await db.select().from(divinationResults).where(sql`id = ${id}`)
    
    if (result[0]) {
      return {
        ...result[0],
        inputData: JSON.parse(result[0].inputData),
        resultData: JSON.parse(result[0].resultData),
      }
    }
    
    return null
  } catch (error) {
    console.error('获取占卜结果失败:', error)
    throw error
  }
}

/**
 * 获取用户的占卜历史
 */
export async function getUserDivinationHistory(userId: string, limit = 10) {
  try {
    const results = await db.select().from(divinationResults)
      .where(sql`user_id = ${userId}`)
      .limit(limit)

    return results.map(r => ({
      ...r,
      inputData: JSON.parse(r.inputData),
      resultData: JSON.parse(r.resultData),
    }))
  } catch (error) {
    console.error('获取占卜历史失败:', error)
    throw error
  }
}

/**
 * 获取最近的占卜结果
 */
export async function getRecentDivinations(type?: string, limit = 10) {
  try {
    // 直接使用 SQL 查询
    const query = type 
      ? `SELECT * FROM divination_results WHERE type = ? ORDER BY created_at DESC LIMIT ?`
      : `SELECT * FROM divination_results ORDER BY created_at DESC LIMIT ?`
    
    const params = type ? [type, limit] : [limit]
    
    // 使用 better-sqlite3 的原生方法
    const stmt = sqliteDb.prepare(query)
    const results = stmt.all(...params)

    return results.map((r: any) => ({
      ...r,
      inputData: JSON.parse(r.input_data),
      resultData: JSON.parse(r.result_data),
    }))
  } catch (error) {
    console.error('获取最近占卜结果失败:', error)
    throw error
  }
}

/**
 * 删除占卜结果
 */
export async function deleteDivinationResult(id: number) {
  try {
    await db.delete(divinationResults).where(sql`id = ${id}`)
    return true
  } catch (error) {
    console.error('删除占卜结果失败:', error)
    throw error
  }
}

/**
 * 生成摘要
 */
function generateSummary(type: string, resultData: any): string {
  switch (type) {
    case 'astrology':
      return `${resultData.sign?.name || '未知星座'} - ${resultData.dailyFortune?.overall || 0}星`
    case 'tarot':
      return `塔罗牌占卜 - ${resultData.cards?.length || 0}张牌`
    case 'bazi':
      return `生辰八字分析 - ${resultData.heavenlyStem || ''}${resultData.earthlyBranch || ''}`
    case 'yijing':
      return `周易占卜 - ${resultData.hexagram?.name || '未知卦象'}`
    default:
      return '占卜结果'
  }
}
