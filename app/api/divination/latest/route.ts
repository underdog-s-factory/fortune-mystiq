import { NextRequest, NextResponse } from 'next/server'
import { getRecentDivinations } from '@/lib/db/service'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const type = searchParams.get('type')

    if (!type) {
      return NextResponse.json({
        success: false,
        error: { message: '请提供占卜类型' }
      }, { status: 400 })
    }

    // 获取最新的占卜结果
    const results = await getRecentDivinations(type, 1)

    if (results.length === 0) {
      return NextResponse.json({
        success: false,
        error: { message: '没有找到占卜结果' }
      }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: results[0]
    })
  } catch (error) {
    console.error('获取占卜结果失败:', error)
    return NextResponse.json({
      success: false,
      error: { message: '服务器错误' }
    }, { status: 500 })
  }
}
