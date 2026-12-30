import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/** Lokar vefnum fyrir gestum þar til hann er tilbúinn. Opnað aftur í „Upplýsingar um fyrirtækið“. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const settings = await payload.findGlobal({ slug: 'settings', depth: 0, req })
  // Þegar lokað eða stillingar ekki til: ekkert að gera.
  if (settings?.siteClosed || !settings?.name) return

  await payload.updateGlobal({
    slug: 'settings',
    locale: 'is',
    data: {
      siteClosed: true,
      closedHeading: 'Vefurinn opnar fljótlega',
      closedText: 'Ég er að leggja lokahönd á nýja vefinn. Þangað til er þér velkomið að hringja.',
    },
    context: { disableRevalidate: true },
    req,
  })
  await payload.updateGlobal({
    slug: 'settings',
    locale: 'en',
    data: {
      closedHeading: 'Opening soon',
      closedText: 'I am putting the finishing touches on my new website. Until then, feel free to call.',
    },
    context: { disableRevalidate: true },
    req,
  })
  payload.logger.info('Vefnum lokað fyrir gestum')
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Efnisbreyting; vefurinn er opnaður í vefstjórninni.
}
