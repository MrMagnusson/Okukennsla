import React from 'react'

import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'

/** Sýnitexti eins og „[SÍMANÚMER]“ á ekki erindi til leitarvéla. */
const real = (value?: string | null) => (value && !value.includes('[') ? value : undefined)

/** Upplýsingar um fyrirtækið á formi sem Google skilur (schema.org). */
export async function StructuredData() {
  const settings = await getCachedGlobal('settings', 0)().catch(() => null)
  if (!settings?.name) return null

  const phone = real(settings.phone)
  const digits = phone?.replace(/[^\d+]/g, '')
  const sameAs = [settings.facebook, settings.instagram].filter(Boolean)

  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings.name,
    description: real(settings.tagline),
    url: getServerSideURL(),
    telephone: digits ? (digits.length === 7 ? `+354${digits}` : digits) : undefined,
    email: real(settings.email),
    areaServed: real(settings.serviceArea),
    address: { '@type': 'PostalAddress', addressCountry: 'IS' },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
