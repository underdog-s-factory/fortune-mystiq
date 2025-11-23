import { NextRequest, NextResponse } from 'next/server'
import { analyzeBaziEnhanced } from '@/lib/services/bazi.service'
import { saveDivinationResult } from '@/lib/db/service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { birthDate, birthTime, gender, name, question } = body

    if (!birthDate || !birthTime) {
      return NextResponse.json({
        success: false,
        error: { message: '请提供完整的出生日期和时间' }
      }, { status: 400 })
    }

    // 使用增强版八字分析
    const result = analyzeBaziEnhanced(
      birthDate,
      birthTime,
      gender || 'male',
      name,
      question
    )

    // 保存到数据库
    const saveResult = await saveDivinationResult({
      type: 'bazi',
      inputData: { birthDate, birthTime, gender, name, question },
      resultData: result
    })

    return NextResponse.json({
      success: true,
      data: result,
      id: saveResult.id
    })
  } catch (error) {
    console.error('八字计算错误:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误' }
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/divination/bazi',
    method: 'POST',
    description: '生辰八字算命',
    parameters: {
      birthDate: { type: 'string', format: 'YYYY-MM-DD', required: true },
      birthTime: { type: 'object', properties: { hour: 'number', minute: 'number' }, required: true },
      gender: { type: 'enum', values: ['male', 'female'], required: false },
      name: { type: 'string', required: false }
    }
  })
}
