import React from 'react'

import { JsonLd } from '@/components/JsonLd'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'
import { businessId, intlPhone, real } from '@/utilities/seo'

/** Upplýsingar um ökukennsluna á formi sem Google og gervigreind skilja (schema.org). */
export async function StructuredData() {
  const settings = await getCachedGlobal('settings', 0, 'is')().catch(() => null)
  if (!settings?.name) return null

  const url = getServerSideURL()
  const sameAs = [settings.facebook, settings.instagram].filter(Boolean)
  const area = real(settings.serviceArea)

  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'DrivingSchool',
            '@id': businessId(),
            name: settings.name,
            description: real(settings.tagline),
            url,
            image: `${url}/deilimynd`,
            logo: `${url}/deilimynd`,
            telephone: intlPhone(settings.phone),
            email: real(settings.email),
            areaServed: area ? { '@type': 'AdministrativeArea', name: area } : undefined,
            address: { '@type': 'PostalAddress', addressCountry: 'IS' },
            knowsLanguage: settings?.englishEnabled ? ['is', 'en'] : ['is'],
            ...(sameAs.length > 0 ? { sameAs } : {}),
          },
          {
            '@type': 'WebSite',
            '@id': `${url}/#vefur`,
            url,
            name: settings.name,
            inLanguage: 'is',
            publisher: { '@id': businessId() },
          },
        ],
      }}
    />
  )
}
