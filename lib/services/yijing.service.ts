// 增强版周易服务 - 使用原项目的增强算法

import { generateEnhancedIChingReading, type EnhancedIChingInput } from '@/lib/algorithms/iChingAlgorithmEnhanced'

export function performYijingReadingEnhanced(
  method: 'time' | 'numbers' = 'time',
  question?: string,
  numbers?: number[]
) {
  const input: EnhancedIChingInput = {
    method,
    timestamp: new Date(),
    numbers,
    question
  }
  
  return generateEnhancedIChingReading(input)
}
