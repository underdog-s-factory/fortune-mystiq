import { cn } from '@/lib/utils/cn'
import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl',
        'bg-white/5 backdrop-blur-xl',
        'border border-white/10',
        'shadow-2xl shadow-black/20',
        hover && 'transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] hover:shadow-primary-500/20',
        className
      )}
    >
      {/* 渐变光晕 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10 pointer-events-none" />
      
      {/* 内容 */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
