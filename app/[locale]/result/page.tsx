'use client'

import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Share2, ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { useEffect, useState, Suspense } from 'react'
import { BackButton } from '@/components/back-button'
import { useTranslations } from 'next-intl'

function ResultContent() {
  const t = useTranslations('Result')
  const searchParams = useSearchParams()
  const type = searchParams.get('type')
  const dataParam = searchParams.get('data')
  
  const [data, setData] = useState<any>(null)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. 尝试从 URL 参数获取数据
    if (dataParam) {
      try {
        const parsedData = JSON.parse(dataParam)
        setData(parsedData)
        setLoading(false)
        return
      } catch (error) {
        console.error('解析 URL 数据失败:', error)
        // 解析失败，继续尝试从 API 获取
      }
    }

    // 2. 从数据库获取最新的占卜结果
    const fetchLatestResult = async () => {
      try {
        const response = await fetch(`/api/divination/latest?type=${type}`)
        const result = await response.json()
        
        if (result.success && result.data) {
          setData(result.data.resultData)
        }
      } catch (error) {
        console.error('获取占卜结果失败:', error)
      } finally {
        setLoading(false)
      }
    }

    if (type) {
      fetchLatestResult()
    } else {
      setLoading(false)
    }
  }, [type, dataParam])

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.log('复制失败:', error)
    }
  }

  const getTitle = () => {
    switch (type) {
      case 'tarot': return t('title.tarot')
      case 'bazi': return t('title.bazi')
      case 'astrology': return t('title.astrology')
      case 'yijing': return t('title.yijing')
      default: return t('title.default')
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'tarot': return '🃏'
      case 'bazi': return '☯️'
      case 'astrology': return '⭐'
      case 'yijing': return '📿'
      default: return '🔮'
    }
  }

  const getBackLink = () => {
    switch (type) {
      case 'tarot': return '/divination/tarot'
      case 'bazi': return '/divination/bazi'
      case 'astrology': return '/divination/astrology'
      case 'yijing': return '/divination/yijing'
      default: return '/'
    }
  }

  const getBackText = () => {
    switch (type) {
      case 'tarot': return t('back.tarot')
      case 'bazi': return t('back.bazi')
      case 'astrology': return t('back.astrology')
      case 'yijing': return t('back.yijing')
      default: return t('back.default')
    }
  }

  if (loading || !data) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔮</div>
          <p className="text-white/60">{t('loading')}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen px-4 py-20">
      <div className="container mx-auto max-w-4xl">
        <Link href={getBackLink()}>
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">{getBackText()}</span>
          </motion.button>
        </Link>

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
              className="text-6xl mb-6"
            >
              {getIcon()}
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              {getTitle()}
            </h1>
            <p className="text-white/40 text-lg font-light">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* 结果内容 */}
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-line text-white/80 leading-relaxed">
                {data.interpretation || data.detailedInterpretation}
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

          {/* 周易卦象信息 */}
          {type === 'yijing' && data.hexagram && (
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">📿 卦象信息</h3>
              <div className="space-y-3 text-white/70">
                <div>
                  <span className="text-white/50">卦名：</span>
                  {data.hexagram.chineseName}卦 ({data.hexagram.name})
                </div>
                <div>
                  <span className="text-white/50">卦象：</span>
                  {data.hexagram.trigrams.upper}上{data.hexagram.trigrams.lower}下
                </div>
                <div>
                  <span className="text-white/50">卦辞：</span>
                  {data.hexagram.judgment}
                </div>
                <div>
                  <span className="text-white/50">象曰：</span>
                  {data.hexagram.image}
                </div>
              </div>
            </div>
          )}

          {/* 塔罗牌信息 */}
          {type === 'tarot' && data.cards && (
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">🃏 抽取的牌</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.cards.map((card: any, index: number) => {
                  const cardInfo = card.card || card;
                  const isReversed = card.isReversed;
                  const meaning = isReversed ? cardInfo.reversed : cardInfo.upright;
                  
                  return (
                    <div key={index} className="bg-white/[0.02] rounded-2xl p-6 text-center hover:bg-white/[0.05] transition-colors">
                      <div className="text-xl font-medium text-white mb-2">
                        {cardInfo.name}
                      </div>
                      <div className="text-sm text-white/60 mb-3 font-medium">
                        {card.position} • {isReversed ? '逆位' : '正位'}
                      </div>
                      {meaning && (
                        <>
                          <div className="text-sm text-white/80 mb-2">
                            <span className="text-white/40">关键词：</span>
                            {meaning.keywords?.join('、')}
                          </div>
                          <div className="text-sm text-white/70 leading-relaxed">
                            {meaning.meaning}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 星座信息 */}
          {type === 'astrology' && data.sign && (
            <div className="bg-white/[0.08] backdrop-blur-md border border-white/[0.15] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">⭐ 星座信息</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl mb-2">{data.sign.symbol} {data.sign.name}</div>
                  <div className="text-white/60 space-y-1">
                    <div>日期：{data.sign.dates}</div>
                    <div>元素：{data.sign.element}</div>
                    <div>守护星：{data.sign.ruler}</div>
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

          {/* 八字命盘 */}
          {type === 'bazi' && data.chart && (
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">☯️ 八字命盘</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-white/[0.02] rounded-2xl p-4">
                  <div className="text-white/60 text-sm mb-1">年柱</div>
                  <div className="text-white font-medium">{data.chart.year.name}</div>
                </div>
                <div className="bg-white/[0.02] rounded-2xl p-4">
                  <div className="text-white/60 text-sm mb-1">月柱</div>
                  <div className="text-white font-medium">{data.chart.month.name}</div>
                </div>
                <div className="bg-white/[0.02] rounded-2xl p-4">
                  <div className="text-white/60 text-sm mb-1">日柱</div>
                  <div className="text-white font-medium">{data.chart.day.name}</div>
                </div>
                <div className="bg-white/[0.02] rounded-2xl p-4">
                  <div className="text-white/60 text-sm mb-1">时柱</div>
                  <div className="text-white font-medium">{data.chart.hour.name}</div>
                </div>
              </div>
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
              {copied ? t('copied') : t('share')}
            </Button>
            <Link href={type === 'astrology' ? '/divination/astrology' : '/'} className="flex-1">
              <Button size="lg" className="w-full justify-center">
                {t('again')}
              </Button>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-white/30 text-sm text-center font-light">
              占卜结果仅供参考，请理性对待
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔮</div>
          <p className="text-white/60">加载中...</p>
        </div>
      </main>
    }>
      <ResultContent />
    </Suspense>
  )
}
