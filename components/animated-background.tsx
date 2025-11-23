'use client'

import { useEffect, useRef, useState } from 'react'
import { constellationPatterns } from '@/lib/data/constellation-patterns'

export function AnimatedBackground() {
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const orb3Ref = useRef<HTMLDivElement>(null)
  const mouseOrbRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 1000, height: 1000 })
  const [selectedConstellations, setSelectedConstellations] = useState<Array<{
    pattern: typeof constellationPatterns[0]
    x: number
    y: number
    delay: number
  }>>([])

  useEffect(() => {
    setMounted(true)
    setDimensions({ width: window.innerWidth, height: window.innerHeight })

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight })
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    setMounted(true)
    
    // 为16个星座分配分散的位置（4行4列布局）
    const positions = [
      { x: 8, y: 12 },    // 第1行第1个
      { x: 28, y: 10 },   // 第1行第2个
      { x: 52, y: 8 },    // 第1行第3个
      { x: 75, y: 11 },   // 第1行第4个
      
      { x: 5, y: 32 },    // 第2行第1个
      { x: 25, y: 35 },   // 第2行第2个
      { x: 50, y: 33 },   // 第2行第3个
      { x: 72, y: 38 },   // 第2行第4个
      
      { x: 10, y: 55 },   // 第3行第1个
      { x: 32, y: 58 },   // 第3行第2个
      { x: 55, y: 56 },   // 第3行第3个
      { x: 78, y: 60 },   // 第3行第4个
      
      { x: 8, y: 78 },    // 第4行第1个
      { x: 30, y: 82 },   // 第4行第2个
      { x: 54, y: 80 },   // 第4行第3个
      { x: 76, y: 85 },   // 第4行第4个
    ]
    
    const allConstellations = constellationPatterns.map((pattern, i) => ({
      pattern,
      x: positions[i].x,
      y: positions[i].y,
      delay: 0,
    }))
    
    setSelectedConstellations(allConstellations)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      
      // 计算鼠标相对于中心的偏移
      const offsetX = (clientX - centerX) / centerX
      const offsetY = (clientY - centerY) / centerY

      // 光晕 1 - 紫色（移动最快）
      if (orb1Ref.current) {
        const moveX = offsetX * 80
        const moveY = offsetY * 80
        orb1Ref.current.style.transform = `translate(${moveX}px, ${moveY}px)`
      }

      // 光晕 2 - 蓝色（移动中等）
      if (orb2Ref.current) {
        const moveX = offsetX * 50
        const moveY = offsetY * 50
        orb2Ref.current.style.transform = `translate(${moveX}px, ${moveY}px)`
      }

      // 光晕 3 - 青色（移动最慢）
      if (orb3Ref.current) {
        const moveX = offsetX * 30
        const moveY = offsetY * 30
        orb3Ref.current.style.transform = `translate(-50%, -50%) translate(${moveX}px, ${moveY}px)`
      }

      // 鼠标跟随光晕
      if (mouseOrbRef.current) {
        mouseOrbRef.current.style.left = `${clientX}px`
        mouseOrbRef.current.style.top = `${clientY}px`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {/* 神秘的渐变背景 */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-950/20 via-[#0A0A0F] to-blue-950/20 pointer-events-none" />

      {/* 动态光晕 1 - 紫色（跟随鼠标） */}
      <div 
        ref={orb1Ref}
        className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 ease-out" 
      />
      
      {/* 动态光晕 2 - 蓝色（跟随鼠标） */}
      <div 
        ref={orb2Ref}
        className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-3xl pointer-events-none transition-transform duration-1500 ease-out" 
      />
      
      {/* 动态光晕 3 - 青色（跟随鼠标） */}
      <div 
        ref={orb3Ref}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-600/20 rounded-full blur-3xl pointer-events-none transition-transform duration-2000 ease-out" 
      />

      {/* 鼠标跟随光晕 - 实时响应 */}
      <div
        ref={mouseOrbRef}
        className="fixed top-0 left-0 w-[200px] h-[200px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ willChange: 'left, top' }}
      />

      {/* 星星粒子效果 */}
      {mounted && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(100)].map((_, i) => {
            const size = Math.random() > 0.8 ? 'w-1.5 h-1.5' : 'w-1 h-1'
            const delay = Math.random() * 5
            const duration = Math.random() * 3 + 2
            const left = Math.random() * 100
            const top = Math.random() * 100
            
            // 2%的星星会变成流星
            const isMeteor = Math.random() > 0.98
            const meteorDelay = Math.random() * 15 + 5 // 5-20秒后出现
            
            return (
              <div
                key={i}
                className="absolute"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                }}
              >
                {/* 普通星星 - 闪烁 */}
                <div
                  className={`${size} bg-white rounded-full animate-twinkle ${isMeteor ? 'meteor-star' : ''}`}
                  style={{
                    animationDelay: `${delay}s`,
                    animationDuration: `${duration}s`,
                    '--meteor-delay': `${meteorDelay}s`,
                  } as React.CSSProperties}
                />
              </div>
            )
          })}
        </div>
      )}

      {/* 12星座图案 - 原样显示 */}
      {mounted && selectedConstellations.length > 0 && (
        <svg
          className="fixed inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 1 }}
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        >
          {selectedConstellations.map((item, idx) => {
            const { pattern, x, y } = item
            
            // 将百分比坐标转换为像素坐标
            const xPx = (x / 100) * dimensions.width
            const yPx = (y / 100) * dimensions.height
            
            // 缩放比例：基于屏幕最小边长的比例，确保在不同屏幕上大小一致且圆是圆的
            // 之前是 0.12 (相对于100单位)，即 12% 的屏幕尺寸
            // 现在我们用像素，所以 scale = min(w, h) * 0.12 / 100 (因为图案是0-100)
            const baseSize = Math.min(dimensions.width, dimensions.height)
            const scale = (baseSize * 0.15) / 100 // 稍微调大一点点到 15%
            
            return (
              <g key={idx} transform={`translate(${xPx}, ${yPx}) scale(${scale})`} opacity="0.5">
                {/* 连线 - 忽隐忽现 */}
                {pattern.lines.map((line, i) => {
                  const start = pattern.stars[line[0]]
                  const end = pattern.stars[line[1]]
                  return (
                    <line
                      key={`line-${i}`}
                      x1={start.x}
                      y1={start.y}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(147, 197, 253, 0.2)"
                      strokeWidth="1.5"
                      className="animate-breathe-weak"
                      style={{
                        animationDelay: `${Math.random() * 5}s`,
                        vectorEffect: 'non-scaling-stroke' // 防止线条随缩放变粗
                      }}
                    />
                  )
                })}
                
                {/* 星点 - 呼吸闪烁 (无位移) */}
                {pattern.stars.map((star, i) => (
                  <circle
                    key={`star-${i}`}
                    cx={star.x}
                    cy={star.y}
                    r="2.5" // 稍微大一点，因为不再被非均匀拉伸
                    fill="white"
                    className="animate-constellation-pulse"
                    style={{
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${Math.random() * 2 + 3}s`
                    }}
                  />
                ))}
              </g>
            )
          })}
        </svg>
      )}

      {/* 微妙的网格 */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} 
      />
    </>
  )
}

