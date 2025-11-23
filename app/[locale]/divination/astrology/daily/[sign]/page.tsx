'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { zodiacList } from '@/lib/data/zodiac-list'

export default function SignDailyPage() {
  const params = useParams()
  const router = useRouter()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  const signName = params.sign as string
  const zodiac = zodiacList.find(z => z.nameEn.toLowerCase() === signName.toLowerCase())

  useEffect(() => {
    if (!zodiac) {
      router.push('/divination/astrology/daily')
      return
    }

    // 获取今日运势
    const fetchDailyFortune = async () => {
      try {
        const response = await fetch(`/api/divination/astrology/daily?sign=${zodiac.name}`)
        const result = await response.json()
        
        if (result.success) {
          setData(result.data)
        }
      } catch (error) {
        console.error('获取今日运势失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDailyFortune()
  }, [zodiac, router])

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.log('复制失败:', error)
    }
  }

  if (!zodiac) {
    return null
  }

  if (loading || !data) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">{zodiac.emoji}</div>
          <p className="text-white/60">加载中...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen px-4 py-20">
      <div className="container mx-auto max-w-4xl">
        <div className="sticky top-4 z-50 mb-8">
          <Link href="/divination/astrology/daily">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors group bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:border-white/20"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm">返回</span>
            </motion.button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 标题 */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-7xl mb-6"
            >
              {zodiac.emoji}
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
              {zodiac.symbol} {zodiac.name}
            </h1>
            <p className="text-white/60 text-lg mb-2">{zodiac.dates}</p>
            <p className="text-white/40 text-sm">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })} 运势
            </p>
          </div>

          {/* 星座信息 */}
          {data.sign && (
            <div className="bg-white/[0.08] backdrop-blur-md border border-white/[0.15] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">⭐ 星座信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-white/60 space-y-1">
                    <div>元素：{data.sign.element}象星座</div>
                    <div>守护星：{data.sign.ruler}</div>
                    <div>品质：{data.sign.quality}星座</div>
                  </div>
                </div>
                {data.luckyElements && (
                  <div>
                    <div className="text-lg font-medium text-white mb-2">🍀 今日幸运</div>
                    <div className="text-white/60 space-y-1">
                      <div>幸运数字：{Array.from(new Set(data.luckyElements.numbers)).join('、')}</div>
                      <div>幸运颜色：{(data.luckyElements.colors || [data.luckyElements.color]).filter(Boolean).join('、')}</div>
                      {data.luckyElements.direction && <div>幸运方位：{data.luckyElements.direction}</div>}
                      {data.luckyElements.time && <div>幸运时间：{data.luckyElements.time}</div>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 运势详情 */}
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-line text-white/80 leading-relaxed">
                {data.interpretation}
              </div>
            </div>
          </div>

          {/* 建议 */}
          {data.advice && data.advice.length > 0 && (
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">💡 建议</h3>
              <ul className="space-y-2">
                {data.advice.map((item: string, index: number) => (
                  <li key={index} className="text-white/70 flex items-start">
                    <span className="text-white/40 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleShare}
              variant="outline"
              size="lg"
              className="flex-1 justify-center"
            >
              <Share2 className="w-4 h-4 mr-2" />
              {copied ? '已复制链接' : '分享运势'}
            </Button>
            <Link href="/divination/astrology/daily" className="flex-1">
              <Button size="lg" className="w-full justify-center">
                查看其他星座
              </Button>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-white/30 text-sm text-center font-light">
              运势仅供参考，请理性对待
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
