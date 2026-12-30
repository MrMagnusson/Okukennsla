import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import { hidePlaceholders } from '@/utilities/hidePlaceholders'
import { englishEnabled } from '@/utilities/englishEnabled'
import { closedForVisitor } from '@/utilities/siteClosed'
import { isLocale, type Locale } from '@/i18n/config'
import { setLocale } from '@/i18n/server'

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    const pages = await payload.find({
      collection: 'pages',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })
    return pages.docs.filter((doc) => doc.slug && doc.slug !== 'home').map(({ slug }) => ({ slug }))
  } catch {
    // Ef gagnagrunnurinn er ekki tilbúinn við smíði eru síðurnar búnar til við fyrstu heimsókn.
    return []
  }
}

type Args = { params: Promise<{ lang: string; slug?: string }> }

/** Les tungumálið úr slóðinni. Enska síðan er aðeins til ef hún hefur verið virkjuð. */
const resolveLocale = async (lang: string): Promise<Locale | null> => {
  if (!isLocale(lang)) return null
  if (lang === 'en' && !(await englishEnabled())) return null
  setLocale(lang)
  return lang
}

export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { lang, slug = 'home' } = await params
  const locale = await resolveLocale(lang)
  if (!locale) notFound()
  // Umgjörðin (layout) sýnir lokuðu síðuna; efnið má ekki fylgja með.
  if (await closedForVisitor()) return null
  const page = await queryPageBySlug(decodeURIComponent(slug), locale)

  if (!page) {
    if (slug === 'home') return <EmptyHome />
    notFound()
  }

  return (
    <article>
      {draft && <LivePreviewListener />}
      <RenderHero {...page.hero} />
      <RenderBlocks blocks={draft ? page.layout : hidePlaceholders(page.layout)} />
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { lang, slug = 'home' } = await params
  const locale = await resolveLocale(lang)
  if (!locale) return {}
  if (await closedForVisitor()) {
    return {
      ...(await generateMeta({ doc: null, locale })),
      robots: { index: false, follow: false },
    }
  }
  return generateMeta({
    doc: await queryPageBySlug(decodeURIComponent(slug), locale),
    locale,
    hasEnglish: await englishEnabled(),
  })
}

const queryPageBySlug = cache(async (slug: string, locale: Locale) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'pages',
    draft,
    locale,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: { slug: { equals: slug } },
  })
  return result.docs?.[0] || null
})

const EmptyHome = () => (
  <div className="container py-28 max-w-2xl">
    <h1 className="text-5xl">Vefurinn er í smíðum</h1>
    <p className="mt-4 text-lg text-muted">
      Engin forsíða hefur verið birt enn. Skráðu þig inn á{' '}
      <Link className="underline" href="/admin">
        /admin
      </Link>
      , búðu til síðu með slóðina „home“ og smelltu á „Birta“.
    </p>
  </div>
)
