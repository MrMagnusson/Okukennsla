import type { Metadata } from 'next'

import { Instrument_Sans, Sora } from 'next/font/google'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { ClosedPage } from '@/components/ClosedPage'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { RevealOnScroll } from '@/components/Reveal'
import { StructuredData } from '@/components/StructuredData'
import { isLocale, locales } from '@/i18n/config'
import { LocaleProvider } from '@/i18n/client'
import { getDictionary } from '@/i18n/dictionary'
import { setLocale } from '@/i18n/server'
import { cn } from '@/utilities/ui'
import { getServerSideURL } from '@/utilities/getURL'
import { closedForVisitor } from '@/utilities/siteClosed'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import '../globals.css'

const instrument = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
})

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  setLocale(lang)
  const t = getDictionary(lang)
  const { isEnabled } = await draftMode()
  const closed = await closedForVisitor()

  return (
    <html className={cn(instrument.variable, sora.variable)} lang={lang}>
      <head>
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        {/* Án JavaScript birtast kaflar strax (sjá components/Reveal) */}
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#efni"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 bg-pine text-white px-4 py-2 rounded-md"
        >
          {t.skipToContent}
        </a>
        <LocaleProvider locale={lang}>
          {closed ? (
            <ClosedPage />
          ) : (
            <>
              <AdminBar adminBarProps={{ preview: isEnabled }} />
              <Header />
              <main id="efni">{children}</main>
              <Footer />
              <StructuredData />
              <RevealOnScroll />
            </>
          )}
        </LocaleProvider>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  // Prufuútgáfur á Vercel eiga ekki að birtast í leit, aðeins aðalvefurinn.
  ...(process.env.VERCEL_ENV === 'preview' ? { robots: { index: false, follow: false } } : {}),
}
