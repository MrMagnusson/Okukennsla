import type { GlobalConfig } from 'payload'

export const PricingPage: GlobalConfig = {
  slug: 'pricing-page',
  label: 'Verðskráarsíða',
  admin: {
    description: 'Efni verðskráarsíðunnar',
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero kafli',
      fields: [
        {
          name: 'badge',
          type: 'text',
          label: 'Merki',
          defaultValue: 'Gegnsætt verðlag',
        },
        {
          name: 'headline',
          type: 'text',
          label: 'Fyrirsögn (fyrir italic hluta)',
          defaultValue: 'Leiðin að ökuskírteini hefst með',
        },
        {
          name: 'headlineItalic',
          type: 'text',
          label: 'Fyrirsögn (italic hluti)',
          defaultValue: 'skýrum markmiðum.',
        },
        {
          name: 'subheadline',
          type: 'textarea',
          label: 'Undirfyrirsögn',
          defaultValue:
            'Vönduð ökukennsla fyrir B-réttindi á höfuðborgarsvæðinu og Suðurnesjum. Hvort sem þú kýst beinskiptingu eða sjálfskiptingu, þá fylgjum við þér alla leið með faglega vinnu að leiðarljósi.',
        },
      ],
    },
    {
      name: 'packages',
      type: 'array',
      label: 'Verðpakkar',
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Tákn',
          defaultValue: 'settings',
          options: [
            { label: 'Gírar', value: 'settings' },
            { label: 'Eldingur', value: 'bolt' },
            { label: 'Stjörnu', value: 'stars' },
          ],
        },
        {
          name: 'name',
          type: 'text',
          label: 'Nafn pakka',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          label: 'Stutt lýsing',
          required: true,
        },
        {
          name: 'price',
          type: 'text',
          label: 'Verð (texti, t.d. "14.500")',
          required: true,
        },
        {
          name: 'priceUnit',
          type: 'text',
          label: 'Verðseðill (t.d. "Verð á ökustund (45 mínútur)")',
          required: true,
        },
        {
          name: 'features',
          type: 'array',
          label: 'Eiginleikar',
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Texti',
              required: true,
            },
          ],
        },
        {
          name: 'featured',
          type: 'checkbox',
          label: 'Vinsællast (auðkennir þennan pakka)',
          defaultValue: false,
        },
        {
          name: 'ctaLabel',
          type: 'text',
          label: 'Takkatexti',
          defaultValue: 'Velja pakka',
        },
      ],
      defaultValue: [
        {
          icon: 'settings',
          name: 'Beinskipting',
          description: 'Fyrir þá sem vilja full réttindi á allar gerðir fólksbíla.',
          price: '14.500',
          priceUnit: 'Verð á ökustund (45 mínútur)',
          features: [
            { text: 'Full B-réttindi' },
            { text: 'Kennsla á beinskiptan bíl' },
            { text: 'Áhersla á kúplingsvinnu' },
            { text: 'Höfuðborgarsvæðið og Suðurnes' },
          ],
          featured: false,
          ctaLabel: 'Velja beinskiptingu',
        },
        {
          icon: 'bolt',
          name: 'Sjálfskipting',
          description: 'Nútímaleg og þægileg leið að prófinu.',
          price: '14.500',
          priceUnit: 'Verð á ökustund (45 mínútur)',
          features: [
            { text: 'Einfaldara nám' },
            { text: 'Kennsla á nýlegan rafbíl' },
            { text: 'Vistakstur og tækni' },
            { text: 'Meiri athygli á umferðina' },
          ],
          featured: true,
          ctaLabel: 'Bóka sjálfskiptingu',
        },
        {
          icon: 'stars',
          name: 'Námskeiðspakki',
          description: 'Heildarlausn fyrir þá sem vilja festa kaup á mörgum tímum.',
          price: '249.000',
          priceUnit: 'Staðgreiðslupakki (18 ökustundir)',
          features: [
            { text: '18 verklegar ökustundir' },
            { text: 'Bíll lagður til í bílpróf' },
            { text: 'Aðgangur að námsmæli' },
            { text: 'Sveigjanleg tímaskráning' },
          ],
          featured: false,
          ctaLabel: 'Velja pakka',
        },
      ],
    },
    {
      name: 'regional',
      type: 'group',
      label: 'Svæðisþjónusta',
      fields: [
        {
          name: 'headline',
          type: 'text',
          label: 'Fyrirsögn',
          defaultValue: 'Kennsla í þínu nærumhverfi.',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Lýsing',
          defaultValue:
            'Kristín Stefanía býður upp á að sækja og skutla nemendum um allt höfuðborgarsvæðið og Suðurnes. Við teljum mikilvægt að námið sé þægilegt og geti hafist beint við heimili þitt eða skóla.',
        },
        {
          name: 'areas',
          type: 'array',
          label: 'Svæði',
          fields: [
            {
              name: 'icon',
              type: 'select',
              label: 'Tákn',
              defaultValue: 'location_on',
              options: [
                { label: 'Staðsetning', value: 'location_on' },
                { label: 'Lykillinn', value: 'explore' },
              ],
            },
            {
              name: 'name',
              type: 'text',
              label: 'Nafn svæðis',
              required: true,
            },
            {
              name: 'cities',
              type: 'text',
              label: 'Bæir',
              required: true,
            },
          ],
          defaultValue: [
            {
              icon: 'location_on',
              name: 'Höfuðborgarsvæðið',
              cities: 'Reykjavík, Kópavogur, Hafnarfjörður, Garðabær',
            },
            {
              icon: 'explore',
              name: 'Suðurnes',
              cities: 'Keflavík, Njarðvík, Grindavík, Sandgerði',
            },
          ],
        },
        {
          name: 'testimonialQuote',
          type: 'textarea',
          label: 'Umsögn',
          defaultValue:
            'Kristín var einstaklega þolinmóð. Ég náði prófinu í fyrstu tilraun í Keflavík!',
        },
        {
          name: 'testimonialAuthor',
          type: 'text',
          label: 'Umsögn - höfundur',
          defaultValue: 'Anna S., nemandi',
        },
      ],
    },
    {
      name: 'faq',
      type: 'array',
      label: 'Algengar spurningar',
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Spurning',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          label: 'Svar',
          required: true,
        },
      ],
      defaultValue: [
        {
          question: 'Hvenær má byrja í ökunámi?',
          answer:
            'Á Íslandi má hefja verklegt ökunám 16 ára að aldri, að því gefnu að nemandinn hafi lokið tilskildum hluta bóklegs náms.',
        },
        {
          question: 'Beinskipting eða sjálfskipting: Hvað ætti ég að velja?',
          answer:
            'Próf á beinskiptan bíl veitir réttindi á alla fólksbíla. Próf á sjálfskiptan bíl takmarkast við sjálfskipta bíla. Flestir nýir rafbílar eru sjálfskiptir.',
        },
        {
          question: 'Hversu margar ökustundir þarf ég?',
          answer:
            'Lágmarksfjöldi ökustunda er 15, en algengt er að nemendur þurfi um 18-24 stundir til að öðlast fullt öryggi fyrir prófið.',
        },
      ],
    },
  ],
}
