import { getCachedGlobal } from '@/utilities/getGlobals'
import { getLinkHref } from '@/components/Link'
import React from 'react'

import { getLocale, getT } from '@/i18n/server'
import { englishEnabled } from '@/utilities/englishEnabled'
import { real } from '@/utilities/seo'

import { HeaderClient, type NavItem } from './Component.client'
import { MobileBar } from './MobileBar'

export async function Header() {
  const [header, settings, showLanguages] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('settings', 0)(),
    englishEnabled(),
  ])

  const items: NavItem[] = (header?.navItems || [])
    .map(({ link }) => ({
      href: link ? getLinkHref(link) : null,
      label: link?.label,
      newTab: Boolean(link?.newTab),
    }))
    .filter((i): i is NavItem => Boolean(i.href && i.label))

  const ctaHref = header?.showCta && header.cta?.link ? getLinkHref(header.cta.link) : null
  const cta =
    ctaHref && header?.cta?.link?.label
      ? { href: ctaHref, label: header.cta.link.label, newTab: Boolean(header.cta.link.newTab) }
      : null

  return (
    <>
      <HeaderClient
        cta={cta}
        items={items}
        locale={getLocale()}
        phone={real(settings?.phone)}
        showLanguages={showLanguages}
        name={settings?.name || 'Ökukennsla'}
        tagline={settings?.tagline || undefined}
      />
      <MobileBar cta={cta} phone={real(settings?.phone)} callLabel={getT().call} />
    </>
  )
}
