'use client'

import { motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

export default function Home() {
  const t = useTranslations('Home');

  const services = [
    {
      title: t('tarot'),
      subtitle: 'Tarot',
      emoji: '🃏',
      path: '/divination/tarot',
    },
    {
      title: t('astrology'),
      subtitle: 'Astrology',
      emoji: '⭐',
      path: '/divination/astrology',
    },
    {
      title: t('bazi'),
      subtitle: 'BaZi',
      emoji: '☯️',
      path: '/divination/bazi',
    },
    {
      title: t('yijing'),
      subtitle: 'I Ching',
      emoji: '📿',
      path: '/divination/yijing',
    },
  ]

  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-32">
        <div className="w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-24"
          >
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight">
              Mystiq
            </h1>
            <p className="text-xl md:text-2xl text-white/40 font-light">
              {t('subtitle')}
            </p>
          </motion.div>

          {/* Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <motion.div
                key={service.path}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.1 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <Link href={service.path}>
                  <div className="group relative p-8 bg-white/[0.03] border border-white/[0.08] rounded-3xl hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-500 cursor-pointer backdrop-blur-sm">
                    {/* 悬停时的光晕效果 */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative">
                      <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">
                        {service.emoji}
                      </div>
                      <h3 className="text-2xl font-semibold mb-2 group-hover:text-white/90 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-white/40 font-mono group-hover:text-white/50 transition-colors">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/30">
            © 2024 Mystiq
          </p>
          <p className="text-xs text-white/20">
            仅供娱乐参考
          </p>
        </div>
      </footer>
    </main>
  )
}
