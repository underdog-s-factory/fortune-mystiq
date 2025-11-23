'use client'

import { usePathname, useRouter } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Languages, Github } from 'lucide-react'
import { useLocale } from 'next-intl'
import Link from 'next/link'

export function LanguageSwitcher() {
  const pathname = usePathname()
  const router = useRouter()
  const locale = useLocale()

  const toggleLanguage = () => {
    const newLocale = locale === 'en' ? 'zh' : 'en'
    // 使用 replace 而不是 push，并确保保留当前路径
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <Link
        href="https://github.com/underdog-s-factory/fortune-mystiq"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button
          variant="ghost"
          size="icon"
          className="text-white/50 hover:text-white hover:bg-white/10 rounded-full"
          title="View on GitHub"
        >
          <Github className="w-5 h-5" />
          <span className="sr-only">GitHub</span>
        </Button>
      </Link>

      {/* <Button
        variant="ghost"
        size="icon"
        onClick={toggleLanguage}
        className="text-white/50 hover:text-white hover:bg-white/10 rounded-full"
        title={locale === 'en' ? 'Switch to Chinese' : '切换到英文'}
      >
        <Languages className="w-5 h-5" />
        <span className="sr-only">Switch Language</span>
      </Button> */}
    </div>
  )
}
