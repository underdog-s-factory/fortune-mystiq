import type { Metadata } from 'next'
import '../fonts.css'
import '../globals.css'
import { AnimatedBackground } from '@/components/animated-background'
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import { LanguageSwitcher } from '@/components/language-switcher'

export const metadata: Metadata = {
  title: 'Mystiq — 探索命运的奥秘',
  description: '现代化的占卜平台，融合古老智慧与科学算法，为你揭示命运的指引',
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();
 
  return (
    <html lang={locale}>
      <body className="min-h-screen bg-[#0A0A0F] text-white antialiased overflow-x-hidden font-sans">
        <NextIntlClientProvider messages={messages}>
          {/* 动画背景 */}
          <AnimatedBackground />
          
          {/* 语言切换按钮 */}
          <LanguageSwitcher />

          {/* 内容 */}
          <div className="relative">
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
