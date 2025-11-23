import { cn } from '@/lib/utils/cn'
import { InputHTMLAttributes, forwardRef } from 'react'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'w-full px-4 py-3 rounded-xl',
        'bg-white/5 backdrop-blur-sm',
        'border border-white/10',
        'text-white placeholder:text-white/40',
        'transition-all duration-300',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
        'focus:bg-white/10',
        'hover:bg-white/8',
        type === 'date' || type === 'time' ? '[color-scheme:dark]' : '',
        className
      )}
      ref={ref}
      {...props}
    />
  )
)

Input.displayName = 'Input'
