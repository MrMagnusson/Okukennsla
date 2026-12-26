import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Kveikir á reiknivélinni á verðskrársíðunni og færir kaflann um Kristínu beint á eftir efsta
 * hluta forsíðunnar. Röðinni er aðeins breytt ef eigandinn hefur ekki raðað köflunum sjálfur,
 * og reiknivélin aðeins stillt ef hún hefur ekki verið sett upp.
 */
const OLD_ORDER = ['steps', 'options', 'cars', 'about']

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

  // Nýju reitirnir og röðin eru sameiginleg báðum tungumálum. Kaflar og liðir halda auðkennum
  // sínum, svo enski textinn helst óbreyttur.
  const prices = await find('verdskra')
  const isLesson = (name?: string | null) => /^ökutími/i.test(name || '')
  if (
    prices?.layout?.some(
      (b) =>
        b.blockType === 'priceList' &&
        !b.showCalculator &&
        (b.items || []).some((item) => isLesson(item.name)),
    )
  ) {
    await payload.update({
      collection: 'pages',
      id: prices.id,
      locale: 'is',
      depth: 0,
      context,
      req,
      data: {
        layout: prices.layout.map((b) =>
          b.blockType === 'priceList' && !b.showCalculator
            ? {
                ...b,
                showCalculator: true,
                calculator: { ...b.calculator, minLessons: 15, maxLessons: 30 },
                items: (b.items || []).map((item) => ({
                  ...item,
                  calculatorRole: isLesson(item.name) ? ('perLesson' as const) : ('once' as const),
                })),
              }
            : b,
        ),
      },
    })
    payload.logger.info('Verðskrá: reiknivél komin inn')
  }

  const home = await find('home')
  const layout = home?.layout || []
  if (home && OLD_ORDER.every((type, i) => layout[i]?.blockType === type)) {
    const about = layout[3]
    await payload.update({
      collection: 'pages',
      id: home.id,
      locale: 'is',
      depth: 0,
      context,
      req,
      data: { layout: [about, ...layout.filter((b) => b !== about)] },
    })
    payload.logger.info('Forsíða: kaflinn um kennarann færður efst')
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Efnisbreyting; röð og reiknivél má stilla í vefstjórninni.
}
