import { cn } from '@/lib/utils/cn'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'icon'
}

export const buttonVariants = {
  primary: 'bg-white/10 hover:bg-white/15 backdrop-blur-xl text-white border border-white/20 hover:border-white/30 shadow-lg shadow-black/20',
  secondary: 'bg-white/5 hover:bg-white/10 backdrop-blur-md text-white border border-white/10 hover:border-white/20',
  ghost: 'hover:bg-white/10 text-white',
  outline: 'border border-white/20 hover:bg-white/5 text-white',
}

export const buttonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  icon: 'h-10 w-10 p-2 flex items-center justify-center',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const variants = buttonVariants
    const sizes = buttonSizes

    return (
      <button
        ref={ref}
        className={cn(
          'relative overflow-hidden rounded-2xl font-medium',
          'flex items-center',
          'transition-all duration-300 ease-out',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-transparent',
          'active:scale-[0.98]',
          'hover:shadow-xl',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {/* 顶部高光 */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        
        {/* 内部光泽 */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50" />
        
        {/* 悬停光晕 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
        
        <span className="relative z-10 flex items-center">{children}</span>
      </button>
    )
  }
)

Button.displayName = 'Button'
