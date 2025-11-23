'use client'

import { useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'

export default function TarotPage() {
  const router = useRouter()
  const [question, setQuestion] = useState('')
  const [spread, setSpread] = useState('threeCard')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!question.trim()) {
      setError('请输入你的问题')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch('/api/divination/tarot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, spreadType: spread })
      })
      
      const data = await response.json()
      
      if (data.success) {
        // 数据已保存到数据库，直接跳转到结果页获取最新记录
        router.push('/result?type=tarot')
      } else {
        setError(data.error?.message || '占卜失败，请重试')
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
        {/* 返回按钮 */}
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
          {/* 标题 */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-7xl mb-8"
            >
              🃏
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              塔罗牌
            </h1>
            <p className="text-white/40 text-lg font-light">
              Tarot Reading
            </p>
          </div>

          {/* 表单 */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-white/60 text-sm font-light">牌阵</label>
              <Select value={spread} onValueChange={setSpread}>
                <SelectTrigger className="h-14 text-lg">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="threeCard">三张牌阵</SelectItem>
                  <SelectItem value="celticCross">凯尔特十字</SelectItem>
                  <SelectItem value="singleCard">单张牌</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <label className="text-white/60 text-sm font-light">你的问题</label>
              <Textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="在此输入你想要占卜的问题..."
                rows={6}
                className="text-lg resize-none"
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
              className="w-full h-14 text-lg"
            >
              {loading ? '占卜中...' : '开始占卜'}
            </Button>
          </form>

          {/* 提示 */}
          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-white/30 text-sm text-center font-light">
              保持内心平静，专注于你的问题
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
