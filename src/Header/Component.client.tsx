'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

export type NavItem = { href: string; label: string; newTab: boolean }

type Props = {
  name: string
  tagline?: string
  items: NavItem[]
  cta: NavItem | null
}

const tabProps = (newTab: boolean) =>
  newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export const HeaderClient: React.FC<Props> = ({ name, tagline, items, cta }) => {
  const pathname = usePathname()
  // Valmyndin er opin fyrir eina slóð; hún lokast sjálfkrafa þegar farið er á aðra síðu.
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-line/70 sticky top-0 z-30">
      <div className="container flex items-center justify-between gap-6 h-[4.5rem]">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label={`${name} – forsíða`}
        >
          {/* Merki: tígulskilti, eins og aðalbrautarmerki */}
          <span aria-hidden className="grid place-items-center size-10 rounded-md bg-pine">
            <span className="block size-[15px] rotate-45 rounded-[3px] bg-coral ring-2 ring-white ring-offset-[3px] ring-offset-pine" />
          </span>
          <span className="leading-tight">
            <span className="block font-display font-semibold text-[1.05rem] tracking-tight text-ink">{name}</span>
            {tagline && <span className="block text-[0.8rem] text-muted">{tagline}</span>}
          </span>
        </Link>

        <nav aria-label="Aðalvalmynd" className="hidden md:flex items-center gap-1">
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
          className="md:hidden -mr-2 p-2"
          aria-expanded={open}
          aria-controls="farsimavalmynd"
          onClick={() => setOpenAt(open ? null : pathname)}
        >
          <span className="sr-only">{open ? 'Loka valmynd' : 'Opna valmynd'}</span>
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
        <nav aria-label="Valmynd" className="container py-4 flex flex-col">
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
