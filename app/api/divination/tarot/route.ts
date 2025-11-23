import { NextRequest, NextResponse } from 'next/server'
import { performTarotReadingEnhanced, tarotSpreads } from '@/lib/services/tarot.service'
import { saveDivinationResult } from '@/lib/db/service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question, spreadType, name, birthDate } = body

    if (!question || !spreadType) {
      return NextResponse.json({
        success: false,
        error: { message: '请提供问题和牌阵类型' }
      }, { status: 400 })
    }

    // 验证牌阵类型
    if (!tarotSpreads[spreadType as keyof typeof tarotSpreads]) {
      return NextResponse.json({
        success: false,
        error: { message: '无效的牌阵类型' }
      }, { status: 400 })
    }

    // 使用增强版塔罗牌占卜
    const result = performTarotReadingEnhanced(
      spreadType as keyof typeof tarotSpreads,
      question,
      { name, birthDate }
    )

    // 保存到数据库
    const saveResult = await saveDivinationResult({
      type: 'tarot',
      inputData: { question, spreadType, name, birthDate },
      resultData: result
    })

    return NextResponse.json({
      success: true,
      data: result,
      id: saveResult.id
    })
  } catch (error) {
    console.error('塔罗牌占卜错误:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误' }
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/divination/tarot',
    method: 'POST',
    description: '塔罗牌占卜',
    parameters: {
      question: { type: 'string', required: true },
      spreadType: { type: 'enum', values: Object.keys(tarotSpreads), required: true },
      name: { type: 'string', required: false },
      birthDate: { type: 'string', format: 'YYYY-MM-DD', required: false }
    },
    spreads: tarotSpreads
  })
}
