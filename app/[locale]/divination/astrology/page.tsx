'use client'

import { useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { DatePicker } from '@/components/date-picker'
import { format } from 'date-fns'
import { ZodiacScroll } from '@/components/zodiac-scroll'

export default function AstrologyPage() {
  const router = useRouter()
  const [birthDate, setBirthDate] = useState<Date>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!birthDate) {
      setError('请选择出生日期')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch('/api/divination/astrology', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          birthDate: format(birthDate, 'yyyy-MM-dd')
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        // 数据已保存到数据库，直接跳转到结果页面
        router.push(`/result?type=astrology`)
      } else {
        setError(data.error?.message || '分析失败，请重试')
      }
    } catch (err) {
      setError('网络错误，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto max-w-2xl">
        <div className="sticky top-4 z-50 mb-8">
          <Link href="/">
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
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-7xl mb-8"
            >
              ⭐
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              星座运势
            </h1>
            <p className="text-white/40 text-lg font-light">
              Astrology Reading
            </p>
          </div>

          {/* 个人星座分析 */}
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 mb-16">
            <h2 className="text-xl font-semibold text-white mb-6">个人星座分析</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <Label className="text-white/60 text-sm font-light">出生日期</Label>
                <DatePicker
                  date={birthDate}
                  onDateChange={setBirthDate}
                  placeholder="选择你的出生日期"
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full h-14 text-lg justify-center"
              >
                {loading ? '分析中...' : '查看运势'}
              </Button>
            </form>
          </div>

          {/* 今日运势区域 */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">今日运势</h2>
              <Link href="/divination/astrology/daily">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  查看全部 →
                </motion.button>
              </Link>
            </div>
            <ZodiacScroll />
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-white/30 text-sm text-center font-light">
              基于西方占星学，分析你的星座特质和运势
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
