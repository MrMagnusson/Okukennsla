import type { Payload, PayloadRequest } from 'payload'

/**
 * Upphafsefni vefsins. Keyrt einu sinni (sjálfkrafa við fyrstu uppsetningu, eða með „npm run seed“).
 * Allt hér má breyta í vefstjórninni á eftir. Hornklofar [ … ] tákna upplýsingar sem vantar.
 */

const paragraph = (text: string) => ({
  type: 'paragraph',
  version: 1,
  direction: 'ltr' as const,
  format: '' as const,
  indent: 0,
  textFormat: 0,
  children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }],
})

const richText = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    children: paragraphs.map(paragraph),
  },
})

const ref = (id: number, label: string) => ({
  link: {
    type: 'reference' as const,
    reference: { relationTo: 'pages' as const, value: id },
    label,
  },
})

export const seed = async (payload: Payload, req?: PayloadRequest): Promise<boolean> => {
  const existing = await payload.count({ collection: 'pages', req })
  if (existing.totalDocs > 0) {
    payload.logger.info('Efni er þegar til – sleppi upphafsefni.')
    return false
  }

  const context = { disableRevalidate: true }
  const opts = { req, context, overrideAccess: true } as const

  payload.logger.info('Set inn upphafsefni…')

  const form = await payload.create({
    ...opts,
    collection: 'forms',
    data: {
      title: 'Hafa samband',
      submitButtonLabel: 'Senda',
      confirmationType: 'message',
      confirmationMessage: richText(
        'Takk fyrir! Ég hef samband eins fljótt og ég get, yfirleitt samdægurs.',
      ),
      fields: [
        { blockType: 'text', name: 'nafn', label: 'Nafn', required: true, width: 50 },
        { blockType: 'text', name: 'simi', label: 'Símanúmer', required: true, width: 50 },
        { blockType: 'email', name: 'netfang', label: 'Netfang', required: false, width: 100 },
        {
          blockType: 'select',
          name: 'bill',
          label: 'Hvernig bíl viltu læra á?',
          width: 100,
          options: [
            { label: 'Beinskiptan', value: 'beinskipt' },
            { label: 'Sjálfskiptan', value: 'sjalfskipt' },
            { label: 'Veit ekki enn', value: 'oakvedid' },
          ],
        },
        { blockType: 'textarea', name: 'skilabod', label: 'Skilaboð', required: false, width: 100 },
      ],
    },
  })

  const contact = await payload.create({
    ...opts,
    collection: 'pages',
    data: {
      title: 'Hafa samband',
      slug: 'hafa-samband',
      _status: 'published',
      hero: {
        type: 'simple',
        heading: 'Hafðu samband',
        intro:
          'Hringdu, sendu póst eða fylltu út formið hér fyrir neðan. Ég svara yfirleitt samdægurs.',
      },
      layout: [
        {
          blockType: 'formBlock',

          blockName: 'Sendu mér línu',
          heading: 'Sendu mér línu',
          intro:
            'Segðu mér aðeins frá þér og hvenær þú vilt byrja. Ég hef samband og við finnum fyrsta tímann.',
          form: form.id,
          showContact: true,
        },
      ],
      meta: {
        title: 'Hafa samband | Kristín Stefanía ökukennari',
        description: 'Bókaðu ökutíma hjá Kristínu Stefaníu. Hringdu eða sendu skilaboð.',
      },
    },
  })

  const prices = await payload.create({
    ...opts,
    collection: 'pages',
    data: {
      title: 'Verðskrá',
      slug: 'verdskra',
      _status: 'published',
      hero: {
        type: 'simple',
        heading: 'Verðskrá',
        intro:
          'Þú greiðir fyrir hvern tíma eftir á. Engin skráningargjöld og enginn falinn kostnaður.',
      },
      layout: [
        {
          blockType: 'priceList',

          blockName: 'Ökukennsla',
          heading: 'Ökukennsla',
          intro: 'Verð frá [DAGSETNING].',
          items: [
            {
              name: 'Ökutími',
              price: '[VERÐ] kr.',
              unit: 'hver tími',
              description: 'Hefðbundinn ökutími, 45 mínútur. Ég sæki þig og skila þér aftur.',
            },
            {
              name: 'Tvöfaldur ökutími',
              price: '[VERÐ] kr.',
              unit: 'tveir tímar í röð',
              description: 'Gott þegar lengra líður á námið og við förum í lengri ferðir.',
              highlight: true,
            },
            {
              name: 'Bíll í verklegt próf',
              price: '[VERÐ] kr.',
              description: 'Upphitunartími fyrir prófið og afnot af bílnum í prófinu sjálfu.',
            },
            {
              name: 'Akstursmat',
              price: '[VERÐ] kr.',
              description:
                'Fyrir þá sem eru með bráðabirgðaskírteini og ætla að fá fullnaðarskírteini.',
            },
          ],
          note: 'Ökuskólar og prófgjöld eru greidd sérstaklega til ökuskóla og Frumherja.',
          links: [ref(contact.id, 'Bóka tíma')],
        },
        {
          blockType: 'faq',

          blockName: 'Greiðslur',
          heading: 'Greiðslur',
          items: [
            {
              question: 'Hvernig greiði ég?',
              answer:
                '[Hvernig fer greiðsla fram, t.d. millifærsla eftir hvern tíma eða nokkra tíma í einu.]',
            },
            {
              question: 'Get ég afbókað tíma?',
              answer: '[Reglur um afbókun, t.d. með sólarhrings fyrirvara.]',
            },
          ],
        },
      ],
      meta: {
        title: 'Verðskrá | Kristín Stefanía ökukennari',
        description: 'Verð á ökutímum, prófum og akstursmati.',
      },
    },
  })

  const home = await payload.create({
    ...opts,
    collection: 'pages',
    data: {
      title: 'Forsíða',
      slug: 'home',
      _status: 'published',
      hero: {
        type: 'image',
        heading: 'Ökukennsla\nhjá Kristínu',
        intro:
          'Ég kenni á beinskiptan og sjálfskiptan bíl og sæki þig hvert sem er á höfuðborgarsvæðinu og Suðurnesjum.',
        links: [ref(contact.id, 'Bóka fyrsta tímann'), ref(prices.id, 'Sjá verðskrá')],
      },
      layout: [
        {
          blockType: 'steps',

          blockName: 'Leiðin að prófinu',
          heading: 'Leiðin að prófinu',
          intro: 'Svona gengur ökunámið fyrir sig, frá fyrsta tíma að skírteininu.',
          items: [
            {
              title: 'Ökuskóli 1',
              text: 'Bóklegt námskeið sem þú tekur hjá ökuskóla. Það má byrja í ökutímum á sama tíma.',
            },
            {
              title: 'Ökutímar',
              text: 'Við byrjum á rólegum götum og tökum stærri verkefni eftir því sem þú nærð tökum á akstrinum.',
            },
            {
              title: 'Ökuskóli 2 og 3',
              text: 'Ökuskóli 2 er bóklegur. Í Ökuskóla 3 æfir þú akstur við erfiðar aðstæður, til dæmis í hálku, í ökugerði.',
            },
            {
              title: 'Bóklegt próf',
              text: 'Þegar bóklega náminu er lokið tekur þú skriflega prófið.',
            },
            {
              title: 'Verklegt próf',
              text: 'Þú tekur prófið á bílnum sem þú hefur æft þig á, og ég er með þér fram að prófi.',
            },
          ],
        },
        {
          blockType: 'options',

          blockName: 'Beinskiptur eða sjálfskiptur?',
          heading: 'Beinskiptur eða sjálfskiptur?',
          items: [
            {
              kicker: 'Beinskipt',
              title: 'Lærðu á kúplinguna',
              text: 'Með próf á beinskiptan bíl máttu keyra bæði beinskipta og sjálfskipta bíla.',
            },
            {
              kicker: 'Sjálfskipt',
              title: 'Einfaldara að byrja',
              text: 'Hentar mörgum vel og þú getur einbeitt þér að umferðinni. Prófið gildir þá aðeins á sjálfskipta bíla.',
            },
          ],
        },
        {
          blockType: 'about',

          blockName: 'Kristín Stefanía Þórarinsdóttir',
          kicker: 'Ökukennarinn þinn',
          heading: 'Kristín Stefanía Þórarinsdóttir',
          text: richText(
            '[Nokkrar línur um Kristínu: hvað hún hefur kennt lengi, hvernig hún nálgast kennsluna og hvað nemendur geta búist við.]',
          ),
          quote: { text: '[Umsögn frá nemanda]', author: '[Nafn nemanda]' },
        },
        {
          blockType: 'faq',

          blockName: 'Algengar spurningar',
          heading: 'Algengar spurningar',
          items: [
            {
              question: 'Hvenær má ég byrja?',
              answer: 'Þú mátt byrja í ökunámi 16 ára og taka bílprófið þegar þú verður 17 ára.',
            },
            {
              question: 'Hvað þarf ég marga ökutíma?',
              answer:
                'Það er misjafnt. Lágmarkið er [FJÖLDI] tímar, en flestir taka nokkra í viðbót áður en þeir fara í próf.',
            },
            {
              question: 'Sækirðu mig?',
              answer:
                'Já. Ég sæki þig heim, í skólann eða í vinnuna, hvar sem er á höfuðborgarsvæðinu og Suðurnesjum.',
            },
            {
              question: 'Má ég æfa mig með foreldri?',
              answer:
                'Já. Þegar þú hefur lokið Ökuskóla 1 og nokkrum tímum hjá mér getur þú fengið æfingaleyfi og æft þig með leiðbeinanda.',
            },
          ],
        },
        {
          blockType: 'cta',

          blockName: 'Viltu bóka fyrsta tímann?',
          heading: 'Viltu bóka fyrsta tímann?',
          text: 'Hringdu eða sendu mér línu og við finnum tíma sem hentar.',
          showPhone: true,
          links: [ref(contact.id, 'Senda skilaboð')],
        },
      ],
      meta: {
        title: 'Kristín Stefanía ökukennari',
        description:
          'Ökukennsla á beinskiptan og sjálfskiptan bíl á höfuðborgarsvæðinu og Suðurnesjum.',
      },
    },
  })

  await payload.updateGlobal({
    ...opts,
    slug: 'settings',
    data: {
      name: 'Kristín Stefanía',
      tagline: 'Ökukennari',
      phone: '[SÍMANÚMER]',
      phoneHours: 'Virka daga kl. 9–18',
      serviceArea: 'Höfuðborgarsvæðið og Suðurnes',
    },
  })

  await payload.updateGlobal({
    ...opts,
    slug: 'header',
    data: {
      navItems: [
        ref(home.id, 'Forsíða'),
        ref(prices.id, 'Verðskrá'),
        ref(contact.id, 'Hafa samband'),
      ],
      showCta: true,
      cta: ref(contact.id, 'Bóka tíma'),
    },
  })

  await payload.updateGlobal({
    ...opts,
    slug: 'footer',
    data: {
      text: 'Ökukennsla á beinskiptan og sjálfskiptan bíl.',
      navItems: [ref(prices.id, 'Verðskrá'), ref(contact.id, 'Hafa samband')],
    },
  })

  payload.logger.info('Upphafsefni komið inn.')
  return true
}
