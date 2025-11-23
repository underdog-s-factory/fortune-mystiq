import { NextRequest, NextResponse } from 'next/server'
import { zodiacSigns } from '@/lib/data/zodiac.data'
import { analyzeAstrology } from '@/lib/services/astrology.service'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const signName = searchParams.get('sign')

    if (!signName) {
      return NextResponse.json({
        success: false,
        error: { message: '请提供星座名称' }
      }, { status: 400 })
    }

    // 查找星座
    const sign = zodiacSigns.find(s => s.name === signName)
    
    if (!sign) {
      return NextResponse.json({
        success: false,
        error: { message: '未找到该星座' }
      }, { status: 404 })
    }

    // 使用星座日期范围的中间日期作为示例
    const today = new Date()
    const currentYear = today.getFullYear()
    
    // 构造一个该星座范围内的日期
    const birthDate = `${currentYear}-${String(sign.dateRange.start.month).padStart(2, '0')}-${String(sign.dateRange.start.day).padStart(2, '0')}`
    
    // 分析星座运势
    const result = analyzeAstrology(birthDate)

    return NextResponse.json({
      success: true,
      data: result
    })
  } catch (error) {
    console.error('获取今日运势失败:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误' }
    }, { status: 500 })
  }
}
