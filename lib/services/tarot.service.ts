// 增强版塔罗牌服务 - 使用原项目的增强算法

import { generateEnhancedTarotReading, tarotSpreads } from '@/lib/algorithms/tarotAlgorithmEnhanced'

export function performTarotReadingEnhanced(
  spreadType: keyof typeof tarotSpreads,
  question?: string,
  userInfo?: { name?: string; birthDate?: string }
) {
  return generateEnhancedTarotReading(spreadType, {
    ...userInfo,
    question
  })
}

export { tarotSpreads }
