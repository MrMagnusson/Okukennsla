import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import type { Page } from '@/payload-types'

/**
 * Nýtt efni á forsíðu: endamark á leiðinni að prófinu, teikningar og „Hentar vel ef“ á
 * valkostunum, kafli um kennslubílana (sjálfskiptan og beinskiptan), staðreyndir um Kristínu,
 * umsagnir og tvær nýjar spurningar. Textar í hornklofum eru staðgenglar sem á eftir að fylla út.
 * Keyrir aðeins ef forsíðan hefur ekki bílakafla, og hver hluti bætist aðeins við ef hann vantar.
 */
type Block = NonNullable<Page['layout']>[number]
type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const T = {
  finish: { is: 'Ökuskírteinið í höfn', en: 'Licence in hand' },
  fit: {
    manual: {
      is: 'þú vilt geta keyrt hvaða bíl sem er.',
      en: 'you want to be able to drive any car.',
    },
    automatic: {
      is: 'þú vilt einbeita þér að umferðinni og ætlar að keyra sjálfskiptan bíl.',
      en: 'you want to focus on the traffic and plan to drive an automatic.',
    },
  },
  seePrices: { is: 'Sjá verð', en: 'See prices' },
  cars: {
    kicker: { is: 'Kennslubílarnir', en: 'The cars' },
    heading: { is: 'Bílarnir sem þú lærir á', en: 'The cars you learn in' },
    list: [
      {
        label: { is: 'Sjálfskiptur', en: 'Automatic' },
        name: 'Xpeng G6',
        image: 'XPeng_G6_019.jpg',
        text: {
          is: '[Nokkrar línur um bílinn: af hverju hann er góður til að læra á.]',
          en: '[A few lines about the car and why it is good to learn in.]',
        },
        points: [
          { is: 'Rafbíll', en: 'Electric' },
          { is: '[Fleiri upplýsingar um bílinn]', en: '[More about the car]' },
        ],
      },
      {
        label: { is: 'Beinskiptur', en: 'Manual' },
        name: 'Kia XCeed',
        image: null,
        text: {
          is: '[Nokkrar línur um bílinn: af hverju hann er góður til að læra á.]',
          en: '[A few lines about the car and why it is good to learn in.]',
        },
        points: [{ is: '[Fleiri upplýsingar um bílinn]', en: '[More about the car]' }],
      },
    ],
  },
  facts: [
    { value: { is: '[X] ár', en: '[X] years' }, label: { is: 'í kennslu', en: 'of teaching' } },
    {
      value: { is: '[FJÖLDI]', en: '[NUMBER]' },
      label: { is: 'nemendur með bílpróf', en: 'students with a licence' },
    },
  ],
  testimonials: {
    heading: { is: 'Það sem nemendur segja', en: 'What students say' },
    text: { is: '[Umsögn frá nemanda]', en: '[Review from a student]' },
    author: { is: '[Nafn nemanda]', en: '[Student name]' },
    detail: { is: '[T.d. Stóðst prófið 2026]', en: '[E.g. Passed the test in 2026]' },
  },
  faq: [
    {
      question: { is: 'Hvað kostar ökunámið í heild?', en: 'How much does it cost in total?' },
      answer: {
        is: 'Það fer eftir því hve marga tíma þú þarft. [Dæmi um heildarkostnað.] Öll verð eru í verðskránni.',
        en: 'It depends on how many lessons you need. [Example of the total cost.] All prices are on the price list.',
      },
    },
    {
      question: {
        is: 'Hvað ef ég næ ekki prófinu í fyrstu tilraun?',
        en: 'What if I fail the test the first time?',
      },
      answer: { is: '[SVAR]', en: '[ANSWER]' },
    },
  ],
}

const iconFor = (kicker?: string | null): 'manual' | 'automatic' | null =>
  /beinskip/i.test(kicker || '') ? 'manual' : /sjálfskip/i.test(kicker || '') ? 'automatic' : null

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const find = async (slug: string) =>
    (
      await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        locale: 'is',
        depth: 0,
        limit: 1,
        draft: false,
        req,
      })
    ).docs[0]

  const home = await find('home')
  if (!home?.layout?.length) return
  if (home.layout.some((b) => b.blockType === 'cars')) return
  const hasTestimonials = home.layout.some((b) => b.blockType === 'testimonials')

  const prices = await find('verdskra')
  const imageId = async (filename: string | null) =>
    filename
      ? ((
          await payload.find({
            collection: 'media',
            where: { filename: { equals: filename } },
            limit: 1,
            depth: 0,
            req,
          })
        ).docs[0]?.id ?? null)
      : null
  const carImages = await Promise.all(T.cars.list.map((c) => imageId(c.image)))

  const layout: Block[] = []
  for (const b of home.layout) {
    if (b.blockType === 'steps') {
      layout.push({ ...b, finish: b.finish || T.finish.is })
    } else if (b.blockType === 'options') {
      layout.push({
        ...b,
        items: (b.items || []).map((item) => {
          const icon = iconFor(item.kicker)
          return {
            ...item,
            icon: item.icon && item.icon !== 'none' ? item.icon : (icon ?? ('none' as const)),
            fit: item.fit || (icon ? T.fit[icon].is : null),
            ...(prices && !item.enableLink
              ? {
                  enableLink: true,
                  link: {
                    type: 'reference' as const,
                    reference: { relationTo: 'pages' as const, value: prices.id },
                    label: T.seePrices.is,
                  },
                }
              : {}),
          }
        }),
      })
      layout.push({
        blockType: 'cars',
        blockName: T.cars.heading.is,
        kicker: T.cars.kicker.is,
        heading: T.cars.heading.is,
        cars: T.cars.list.map((c, i) => ({
          label: c.label.is,
          name: c.name,
          media: carImages[i],
          text: c.text.is,
          points: c.points.map((p) => ({ text: p.is })),
        })),
      })
    } else if (b.blockType === 'feature' && b.heading === 'Bíllinn sem þú lærir á') {
      // Eldri prufuútgáfa af bílakaflanum; bílakaflinn kemur í staðinn.
      continue
    } else if (b.blockType === 'about') {
      layout.push({
        ...b,
        facts: b.facts?.length
          ? b.facts
          : T.facts.map((f) => ({ value: f.value.is, label: f.label.is })),
      })
      if (!hasTestimonials)
        layout.push({
          blockType: 'testimonials',
          blockName: T.testimonials.heading.is,
          heading: T.testimonials.heading.is,
          items: [0, 1, 2].map(() => ({
            text: T.testimonials.text.is,
            author: T.testimonials.author.is,
            detail: T.testimonials.detail.is,
          })),
        })
    } else if (b.blockType === 'faq') {
      const existing = new Set((b.items || []).map((item) => item.question))
      layout.push({
        ...b,
        items: [
          ...(b.items || []),
          ...T.faq
            .filter((q) => !existing.has(q.question.is))
            .map((q) => ({ question: q.question.is, answer: q.answer.is })),
        ],
      })
    } else {
      layout.push(b)
    }
  }

  const updated = await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'is',
    depth: 0,
    context,
    req,
    data: { layout },
  })

  // Enska: sömu kaflar (sömu auðkenni), með enskum texta þar sem hann er nýr.
  const en = await payload.findByID({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    fallbackLocale: false,
    depth: 0,
    draft: false,
    req,
  })
  const enBlocks = new Map((en.layout || []).map((b) => [b.id, b]))

  const enLayout: Block[] = (updated.layout || []).map((isBlock) => {
    const old = enBlocks.get(isBlock.id)
    switch (isBlock.blockType) {
      case 'steps': {
        const b = (old as Of<'steps'>) ?? isBlock
        return { ...b, finish: T.finish.en }
      }
      case 'options': {
        const b = (old as Of<'options'>) ?? isBlock
        const enItems = new Map((b.items || []).map((item) => [item.id, item]))
        return {
          ...b,
          items: (isBlock.items || []).map((item) => {
            const e = enItems.get(item.id) ?? item
            const icon = item.icon === 'manual' || item.icon === 'automatic' ? item.icon : null
            return {
              ...e,
              icon: item.icon,
              fit: icon && (!e.fit || e.fit === item.fit) ? T.fit[icon].en : e.fit,
              enableLink: item.enableLink,
              link:
                item.link && item.link.label === T.seePrices.is
                  ? { ...item.link, label: T.seePrices.en }
                  : e.link,
            }
          }),
        }
      }
      case 'cars':
        return {
          ...isBlock,
          kicker: T.cars.kicker.en,
          heading: T.cars.heading.en,
          cars: (isBlock.cars || []).map((c, i) => ({
            ...c,
            label: T.cars.list[i]?.label.en ?? c.label,
            text: T.cars.list[i]?.text.en ?? c.text,
            points: (c.points || []).map((p, j) => ({
              id: p.id,
              text: T.cars.list[i]?.points[j]?.en ?? p.text,
            })),
          })),
        }
      case 'about': {
        const b = (old as Of<'about'>) ?? isBlock
        return {
          ...b,
          facts: (isBlock.facts || []).map((f, i) => ({
            id: f.id,
            value: T.facts[i]?.value.en ?? f.value,
            label: T.facts[i]?.label.en ?? f.label,
          })),
        }
      }
      case 'testimonials':
        if (old) return old
        return {
          ...isBlock,
          heading: T.testimonials.heading.en,
          items: (isBlock.items || []).map((item) => ({
            id: item.id,
            text: T.testimonials.text.en,
            author: T.testimonials.author.en,
            detail: T.testimonials.detail.en,
          })),
        }
      case 'faq': {
        const b = (old as Of<'faq'>) ?? isBlock
        const enItems = new Map((b.items || []).map((item) => [item.id, item]))
        return {
          ...b,
          items: (isBlock.items || []).map((item) => {
            const added = T.faq.find((q) => q.question.is === item.question)
            if (added) return { id: item.id, question: added.question.en, answer: added.answer.en }
            return enItems.get(item.id) ?? item
          }),
        }
      }
      default:
        return old ?? isBlock
    }
  })

  await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'en',
    depth: 0,
    context,
    req,
    data: { layout: enLayout },
  })
  payload.logger.info('Forsíða: nýir kaflar komnir inn')
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
