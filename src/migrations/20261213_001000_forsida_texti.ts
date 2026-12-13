import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Ný fyrirsögn og stuttir punktar á forsíðu. Breytir aðeins ef gamla fyrirsögnin er óbreytt,
 * svo ekkert sem hefur verið skrifað í vefstjórninni sé yfirskrifað.
 */
const OLD_IS = ['Ökukennsla\nKristínar', 'Ökukennsla\nhjá Kristínu']
const OLD_EN = ['Driving lessons\nwith Kristín']

const NEW = {
  is: {
    heading: 'Lærðu að keyra\ná þínum hraða',
    highlights: ['Beinskipt og sjálfskipt', 'Ég sæki þig', 'Höfuðborgarsvæðið og Suðurnes'],
  },
  en: {
    heading: 'Learn to drive\nat your own pace',
    highlights: ['Manual and automatic', 'I pick you up', 'Reykjavík area and Suðurnes'],
  },
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    locale: 'is',
    depth: 0,
    limit: 1,
    draft: false,
    req,
  })
  const home = docs[0]
  if (!home?.hero || !OLD_IS.includes(home.hero.heading ?? '')) return

  const highlights = home.hero.highlights?.length
    ? home.hero.highlights
    : NEW.is.highlights.map((text) => ({ text }))
  const updated = await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'is',
    depth: 0,
    context,
    req,
    data: { hero: { ...home.hero, heading: NEW.is.heading, highlights } },
  })

  const en = await payload.findByID({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    fallbackLocale: false,
    depth: 0,
    draft: false,
    req,
  })
  const enHeading = en.hero?.heading
  const useNewHeading = !enHeading || OLD_EN.includes(enHeading)
  await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    depth: 0,
    context,
    req,
    data: {
      hero: {
        ...en.hero,
        type: en.hero?.type ?? 'image',
        heading: useNewHeading ? NEW.en.heading : enHeading,
        highlights: (updated.hero?.highlights || []).map((h, i) => ({
          id: h.id,
          text:
            en.hero?.highlights?.find((e) => e.id === h.id)?.text || NEW.en.highlights[i] || h.text,
        })),
      },
    },
  })
  payload.logger.info('Forsíða: ný fyrirsögn og punktar')
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
