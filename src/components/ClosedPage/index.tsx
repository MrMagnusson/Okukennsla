import React from 'react'

import { getT } from '@/i18n/server'
import { formatPhone, phoneHref } from '@/utilities/contact'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { real } from '@/utilities/seo'

/** Það eina sem gestir sjá á meðan vefurinn er lokaður. Textinn er í „Upplýsingar um fyrirtækið“. */
export async function ClosedPage() {
  const settings = await getCachedGlobal('settings', 0)()
  const t = getT()
  const phone = real(settings?.phone)

  return (
    <main id="efni" className="flex min-h-svh flex-col bg-pine text-white">
      <div className="container flex flex-1 flex-col justify-center py-20">
        <p className="font-display text-xl font-semibold">{settings?.name}</p>
        {real(settings?.tagline) && <p className="mt-1 text-white/75">{settings.tagline}</p>}
        <h1 className="mt-12 max-w-3xl text-4xl text-white sm:text-6xl">
          {real(settings?.closedHeading) || t.closedHeading}
        </h1>
        {real(settings?.closedText) && (
          <p className="mt-6 max-w-xl text-lg whitespace-pre-line text-white/85">
            {settings.closedText}
          </p>
        )}
        {phone && (
          <p className="mt-10">
            <a
              href={phoneHref(phone)}
              className="inline-block rounded-lg bg-white px-7 py-4 font-semibold text-pine"
            >
              {t.callUs} {formatPhone(phone)}
            </a>
          </p>
        )}
      </div>
      <div className="container pb-8">
        {/* Venjulegur tengill: slóðin setur köku og þarf fulla hleðslu, ekki forsókn. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/next/skoda" rel="nofollow" className="text-sm text-white/75 underline">
          {t.login}
        </a>
      </div>
    </main>
  )
}
