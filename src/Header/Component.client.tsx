'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import { localizePath, publicPath, switchLocalePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { formatPhone, phoneHref } from '@/utilities/contact'
import { cn } from '@/utilities/ui'

export type NavItem = { href: string; label: string; newTab: boolean }

type Props = {
  name: string
  tagline?: string
  items: NavItem[]
  cta: NavItem | null
  locale: Locale
  phone?: string
  showLanguages: boolean
}

const LANGUAGES: { code: Locale; label: string; short: string }[] = [
  { code: 'is', label: 'Íslenska', short: 'IS' },
  { code: 'en', label: 'English', short: 'EN' },
]

const tabProps = (newTab: boolean) =>
  newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export const HeaderClient: React.FC<Props> = ({
  name,
  tagline,
  items,
  cta,
  locale,
  phone,
  showLanguages,
}) => {
  const pathname = publicPath(usePathname())
  const t = getDictionary(locale)
  const home = localizePath('/', locale)
  // Valmyndin er opin fyrir eina slóð; hún lokast sjálfkrafa þegar farið er á aðra síðu.
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname

  const isActive = (href: string) => (href === home ? pathname === home : pathname.startsWith(href))

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-line/70 sticky top-0 z-30">
      {showLanguages && (
        <div className="bg-pine-deep text-white/80 text-[0.8rem]">
          <div className="container flex items-center justify-between h-8">
            {phone && (
              <a href={phoneHref(phone)} className="hover:text-white tabular-nums">
                {t.phone} {formatPhone(phone)}
              </a>
            )}
            <nav aria-label={t.language} className="flex items-center gap-1 -mr-2 ml-auto">
              {LANGUAGES.map((lang) => (
                <Link
                  key={lang.code}
                  href={switchLocalePath(pathname, lang.code)}
                  hrefLang={lang.code}
                  lang={lang.code}
                  aria-current={lang.code === locale ? 'true' : undefined}
                  className="px-2 py-1 rounded hover:text-white aria-[current=true]:text-white aria-[current=true]:font-semibold"
                >
                  <span className="sm:hidden">{lang.short}</span>
                  <span className="hidden sm:inline">{lang.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
      <div className="container flex items-center justify-between gap-3 md:gap-6 h-[4.5rem]">
        <Link
          href={home}
          className="flex min-w-0 items-center gap-3 md:shrink-0"
          aria-label={`${name} – ${t.homeSuffix}`}
        >
          {/* Merki: tígulskilti, eins og aðalbrautarmerki */}
          <span aria-hidden className="grid place-items-center size-10 shrink-0 rounded-md bg-pine">
            <span className="block size-[15px] rotate-45 rounded-[3px] bg-coral ring-2 ring-white ring-offset-[3px] ring-offset-pine" />
          </span>
          <span className="leading-tight">
            <span className="block font-display font-semibold text-[0.95rem] sm:text-[1.05rem] tracking-tight text-ink">{name}</span>
            {tagline && <span className="block text-[0.8rem] text-muted">{tagline}</span>}
          </span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden md:flex items-center gap-1">
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              {...tabProps(item.newTab)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'px-3 py-2 text-[0.95rem] font-medium text-muted hover:text-pine transition-colors rounded-md',
                'aria-[current=page]:text-pine aria-[current=page]:underline decoration-coral decoration-2 underline-offset-[10px]',
              )}
            >
              {item.label}
            </Link>
          ))}
          {cta && (
            <Button asChild size="sm" className="ml-3">
              <Link href={cta.href} {...tabProps(cta.newTab)}>
                {cta.label}
              </Link>
            </Button>
          )}
        </nav>

        <button
          type="button"
          className="md:hidden -mr-2 shrink-0 p-2"
          aria-expanded={open}
          aria-controls="farsimavalmynd"
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
          <span aria-hidden className="flex flex-col gap-[5px] w-6">
            <span
              className={cn('h-0.5 bg-ink transition', open && 'translate-y-[7px] rotate-45')}
            />
            <span className={cn('h-0.5 bg-ink transition', open && 'opacity-0')} />
            <span
              className={cn('h-0.5 bg-ink transition', open && '-translate-y-[7px] -rotate-45')}
            />
          </span>
        </button>
      </div>

      <div id="farsimavalmynd" hidden={!open} className="md:hidden border-t border-line/70 bg-white">
        <nav aria-label={t.menu} className="container py-4 flex flex-col">
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              {...tabProps(item.newTab)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="py-3 text-lg font-medium border-b border-line/70 aria-[current=page]:text-pine"
            >
              {item.label}
            </Link>
          ))}
          {cta && (
            <Button asChild className="mt-5">
              <Link href={cta.href} {...tabProps(cta.newTab)}>
                {cta.label}
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  )
}
