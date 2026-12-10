import { getCachedGlobal } from '@/utilities/getGlobals'
import { getLinkHref } from '@/components/Link'
import React from 'react'

import { HeaderClient, type NavItem } from './Component.client'

export async function Header() {
  const [header, settings] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getCachedGlobal('settings', 0)(),
  ])

  const items: NavItem[] = (header?.navItems || [])
    .map(({ link }) => ({
      href: getLinkHref(link),
      label: link.label,
      newTab: Boolean(link.newTab),
    }))
    .filter((i): i is NavItem => Boolean(i.href && i.label))

  const ctaHref = header?.showCta && header.cta?.link ? getLinkHref(header.cta.link) : null
  const cta =
    ctaHref && header?.cta?.link?.label
      ? { href: ctaHref, label: header.cta.link.label, newTab: Boolean(header.cta.link.newTab) }
      : null

  return (
    <HeaderClient
      cta={cta}
      items={items}
      name={settings?.name || 'Ökukennsla'}
      tagline={settings?.tagline || undefined}
    />
  )
}
