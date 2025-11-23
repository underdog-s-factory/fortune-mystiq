// 增强版八字分析服务 - 使用原项目的增强算法

import { generateEnhancedBaziReading } from '@/lib/algorithms/baziAlgorithmEnhanced'
import type { BaziInput } from '@/lib/algorithms/baziAlgorithm'

export function analyzeBaziEnhanced(
  birthDate: string,
  birthTime?: { hour: number; minute: number },
  gender?: 'male' | 'female',
  name?: string,
  question?: string
) {
  const date = new Date(birthDate)
  
  const input: BaziInput = {
    birthDate: date,
    birthTime,
    gender,
    name
  }
  
  return generateEnhancedBaziReading(input, question)
}

export type { BaziInput }
