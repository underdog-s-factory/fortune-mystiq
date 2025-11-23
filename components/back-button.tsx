'use client'

import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/navigation'

interface BackButtonProps {
  href: string
  label?: string
}

export function BackButton({ href, label = '返回' }: BackButtonProps) {
  return (
    <div className="sticky top-4 z-50 mb-8">
      <Link href={href}>
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 text-white/40 hover:text-white transition-colors group bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:border-white/20"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">{label}</span>
        </motion.button>
      </Link>
    </div>
  )
}
