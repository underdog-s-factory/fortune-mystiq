'use client'

import { zodiacList } from '@/lib/data/zodiac-list'
import Link from 'next/link'
import { useState } from 'react'

export function ZodiacScroll() {
  const [isPaused, setIsPaused] = useState(false)
  
  // 分成两行
  const row1 = zodiacList.slice(0, 6)
  const row2 = zodiacList.slice(6, 12)

  return (
    <div className="relative">
      <div 
        className="overflow-hidden space-y-6 relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        {/* 第一行 - 向左滚动 */}
        <div className="relative mb-6">
          <div 
            className="flex gap-4 zodiac-scroll-left"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              width: 'fit-content',
            }}
          >
            {[...row1, ...row1, ...row1, ...row1].map((zodiac, index) => (
              <Link
                key={`row1-${index}`}
                href={`/divination/astrology/daily/${zodiac.nameEn.toLowerCase()}`}
                className="flex-shrink-0"
              >
                <div className="w-32 h-32 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/15 hover:border-white/30 transition-colors cursor-pointer">
                  <div className="text-4xl">{zodiac.emoji}</div>
                  <div className="text-white font-medium text-sm">{zodiac.name}</div>
                  <div className="text-white/40 text-xs">{zodiac.dates}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 第二行 - 向右滚动 */}
        <div className="relative">
          <div 
            className="flex gap-4 zodiac-scroll-right"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              width: 'fit-content',
            }}
          >
            {[...row2, ...row2, ...row2, ...row2].map((zodiac, index) => (
              <Link
                key={`row2-${index}`}
                href={`/divination/astrology/daily/${zodiac.nameEn.toLowerCase()}`}
                className="flex-shrink-0"
              >
                <div className="w-32 h-32 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-white/15 hover:border-white/30 transition-colors cursor-pointer">
                  <div className="text-4xl">{zodiac.emoji}</div>
                  <div className="text-white font-medium text-sm">{zodiac.name}</div>
                  <div className="text-white/40 text-xs">{zodiac.dates}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
