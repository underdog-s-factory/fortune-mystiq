import { NextRequest, NextResponse } from 'next/server'
import { performYijingReadingEnhanced } from '@/lib/services/yijing.service'
import { saveDivinationResult } from '@/lib/db/service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question, method = 'time', numbers } = body

    // 使用增强版周易占卜
    const result = performYijingReadingEnhanced(
      method as 'time' | 'numbers',
      question,
      numbers
    )

    // 保存到数据库
    const saveResult = await saveDivinationResult({
      type: 'yijing',
      inputData: { question, method, numbers },
      resultData: result
    })

    return NextResponse.json({
      success: true,
      data: result,
      id: saveResult.id
    })
  } catch (error) {
    console.error('周易占卜错误:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误' }
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/divination/yijing',
    method: 'POST',
    description: '周易占卜',
    parameters: {
      question: { type: 'string', required: false }
    }
  })
}
