'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { publicPath } from '@/i18n/config'
import { phoneHref } from '@/utilities/contact'
import { cn } from '@/utilities/ui'

import type { NavItem } from './Component.client'

type Props = { phone?: string; callLabel: string; cta: NavItem | null }

/**
 * Föst stika neðst í síma: hringja eða bóka. Birtist þegar skrollað er fram hjá efsta hluta
 * síðunnar og sést ekki á síðunni sem bókunarhnappurinn vísar á.
 */
export const MobileBar: React.FC<Props> = ({ phone, callLabel, cta }) => {
  const pathname = publicPath(usePathname())
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 480)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  if ((!phone && !cta) || pathname === cta?.href) return null

  return (
    <div
      data-mobile-bar
      inert={!visible}
      className={cn(
        'fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white md:hidden',
        'pb-[env(safe-area-inset-bottom)] transition-transform duration-300 motion-reduce:transition-none',
        !visible && 'translate-y-full',
      )}
    >
      <div className="container flex gap-3 py-3">
        {phone && (
          <Button asChild variant="outline" className="flex-1">
            <a href={phoneHref(phone)}>{callLabel}</a>
          </Button>
        )}
        {cta && (
          <Button asChild variant="accent" className="flex-1">
            <Link
              href={cta.href}
              {...(cta.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {cta.label}
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
