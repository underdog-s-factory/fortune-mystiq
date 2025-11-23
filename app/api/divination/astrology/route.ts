import { NextRequest, NextResponse } from 'next/server'
import { analyzeAstrology } from '@/lib/services/astrology.service'
import { saveDivinationResult } from '@/lib/db/service'
import { initializeDatabase } from '@/lib/db/init-db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { birthDate } = body

    if (!birthDate) {
      return NextResponse.json({
        success: false,
        error: { message: '请提供出生日期' }
      }, { status: 400 })
    }

    // 分析星座
    const result = analyzeAstrology(birthDate)

    // 保存到数据库（可选，失败不影响返回结果）
    try {
      // 确保数据库已初始化
      await initializeDatabase()
      
      // 保存结果
      await saveDivinationResult({
        type: 'astrology',
        inputData: { birthDate },
        resultData: result,
      })
    } catch (dbError) {
      console.error('保存到数据库失败:', dbError)
      // 不影响返回结果
    }

    return NextResponse.json({
      success: true,
      data: result
    })
  } catch (error) {
    console.error('星座分析错误:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误，请稍后重试' }
    }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/divination/astrology',
    method: 'POST',
    description: '星座运势分析',
    parameters: {
      birthDate: { type: 'string', format: 'YYYY-MM-DD', required: true },
      birthPlace: { type: 'string', required: false }
    }
  })
}
