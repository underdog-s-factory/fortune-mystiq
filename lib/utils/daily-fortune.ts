// 基于算法生成每日简要运势

import { generateFortuneText } from './fortune-generator'

export interface DailyFortuneSummary {
  score: number // 3-5星
  summary: string
}

// 根据星座和日期生成确定性的运势
export function getDailyFortuneSummary(zodiacName: string, element: string): DailyFortuneSummary {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  
  // 使用星座名称和日期作为种子生成伪随机数
  const hash = (str: string) => {
    let h = seed
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(31, h) + str.charCodeAt(i) | 0
    }
    return Math.abs(h)
  }
  
  const signHash = hash(zodiacName)
  const random = (offset: number) => ((signHash + offset) % 100) / 100
  
  // 根据星座元素特征调整运势倾向
  const elementBonus = {
    '火': 0.2,
    '土': 0.1,
    '风': 0.15,
    '水': 0.15
  }
  
  const bonus = elementBonus[element as keyof typeof elementBonus] || 0
  
  // 计算运势分数（3-5星）
  const score = Math.min(5, Math.max(3, Math.floor(random(1) * 3 + 3 + bonus)))
  
  // 随机选择一个方面作为今日摘要
  const aspects = ['love', 'career', 'wealth', 'health'] as const
  const aspectIndex = Math.floor(random(2) * 4)
  const aspect = aspects[aspectIndex]
  
  const text = generateFortuneText(aspect, score, element, seed)
  
  // 组合描述和建议，让简介看起来更像算法生成的完整句子
  let summary = text.desc
  if (random(3) > 0.5) {
    summary += `，${text.advice}`
  }
  
  return { score, summary }
}
