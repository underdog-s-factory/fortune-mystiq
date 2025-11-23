'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { zodiacList } from '@/lib/data/zodiac-list'
import { getDailyFortuneSummary } from '@/lib/utils/daily-fortune'

export default function DailyAstrologyPage() {
  return (
    <main className="min-h-screen px-4 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="sticky top-4 z-50 mb-8">
          <Link href="/divination/astrology">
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
              今日运势
            </h1>
            <p className="text-white/40 text-lg font-light">
              {new Date().toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {/* 12星座网格 */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {zodiacList.map((zodiac, index) => {
              // 基于算法生成今日运势
              const fortune = getDailyFortuneSummary(zodiac.name, zodiac.element)
              const stars = '★'.repeat(fortune.score) + '☆'.repeat(5 - fortune.score)
              
              return (
                <Link
                  key={zodiac.nameEn}
                  href={`/divination/astrology/daily/${zodiac.nameEn.toLowerCase()}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 hover:bg-white/15 hover:border-white/30 transition-all cursor-pointer group"
                  >
                    <div className="text-center">
                      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                        {zodiac.emoji}
                      </div>
                      <div className="text-3xl mb-2">{zodiac.symbol}</div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {zodiac.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-2">{zodiac.dates}</p>
                      
                      {/* 今日运势简要 */}
                      <div className="mb-3 space-y-1">
                        <div className="text-yellow-400 text-sm">{stars}</div>
                        <p className="text-white/70 text-xs">{fortune.summary}</p>
                      </div>
                      
                      <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-white/80 text-xs">
                        点击查看详情
                      </div>
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-white/30 text-sm text-center font-light">
              点击星座查看今日详细运势
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
