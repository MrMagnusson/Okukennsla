import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'
import { buttons } from '@/fields/linkGroup'
import { localizeBlock } from '@/fields/localize'

const heading = (defaultValue?: string) =>
  ({ name: 'heading', type: 'text', label: 'Fyrirsögn', defaultValue }) as const

const intro = {
  name: 'intro',
  type: 'textarea',
  label: 'Inngangstexti',
  admin: { rows: 2 },
} as const

const richText = lexicalEditor({
  features: ({ rootFeatures }) => [
    ...rootFeatures,
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})

export const StepsBlock: Block = {
  slug: 'steps',
  interfaceName: 'StepsBlock',
  labels: { singular: 'Skref í ferli', plural: 'Skref í ferli' },
  admin: { group: 'Efni' },
  fields: [
    heading('Leiðin að prófinu'),
    intro,
    {
      name: 'items',
      type: 'array',
      label: 'Skref',
      labels: { singular: 'Skref', plural: 'Skref' },
      minRows: 1,
      maxRows: 8,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#TitleRowLabel' } },
      fields: [
        { name: 'title', type: 'text', label: 'Heiti', required: true },
        { name: 'text', type: 'textarea', label: 'Lýsing', admin: { rows: 2 } },
      ],
    },
    {
      name: 'finish',
      type: 'text',
      label: 'Endamark',
      defaultValue: 'Ökuskírteinið í höfn',
      admin: {
        description:
          'Birtist neðst þegar bíllinn hefur keyrt alla leiðina niður. Skildu eftir autt til að sleppa því.',
      },
    },
  ],
}

export const OptionsBlock: Block = {
  slug: 'options',
  interfaceName: 'OptionsBlock',
  labels: { singular: 'Valkostir hlið við hlið', plural: 'Valkostir hlið við hlið' },
  admin: { group: 'Efni' },
  fields: [
    { ...heading(), admin: { description: 'Má vera tómt.' } },
    {
      name: 'items',
      type: 'array',
      label: 'Valkostir',
      labels: { singular: 'Valkostur', plural: 'Valkostir' },
      minRows: 1,
      maxRows: 3,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#TitleRowLabel' } },
      fields: [
        {
          name: 'kicker',
          type: 'text',
          label: 'Lítill texti fyrir ofan',
          admin: { description: 'T.d. „Beinskipt“' },
        },
        { name: 'title', type: 'text', label: 'Fyrirsögn', required: true },
        { name: 'text', type: 'textarea', label: 'Texti', admin: { rows: 3 } },
        {
          name: 'icon',
          type: 'select',
          label: 'Teikning',
          defaultValue: 'none',
          options: [
            { label: 'Engin', value: 'none' },
            { label: 'Gírstöng (beinskipt)', value: 'manual' },
            { label: 'P R N D (sjálfskipt)', value: 'automatic' },
          ],
        },
        {
          name: 'fit',
          type: 'textarea',
          label: 'Hentar vel ef…',
          admin: {
            rows: 2,
            description: 'T.d. „þú vilt geta keyrt hvaða bíl sem er.“ Má vera autt.',
          },
        },
        { name: 'enableLink', type: 'checkbox', label: 'Sýna tengil' },
        link({ overrides: { admin: { condition: (_, s) => Boolean(s?.enableLink) } } }),
      ],
    },
  ],
}

export const PriceListBlock: Block = {
  slug: 'priceList',
  interfaceName: 'PriceListBlock',
  labels: { singular: 'Verðskrá', plural: 'Verðskrár' },
  admin: { group: 'Efni' },
  fields: [
    heading('Verðskrá'),
    intro,
    {
      name: 'items',
      type: 'array',
      label: 'Liðir í verðskrá',
      labels: { singular: 'Liður', plural: 'Liðir' },
      minRows: 1,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#NameRowLabel' } },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Heiti', required: true, admin: { width: '50%' } },
            {
              name: 'price',
              type: 'text',
              label: 'Verð',
              required: true,
              admin: {
                width: '25%',
                description: 'T.d. „14500 kr.“ Þúsundapunktur bætist við sjálfkrafa.',
              },
            },
            {
              name: 'unit',
              type: 'text',
              label: 'Eining',
              admin: { width: '25%', description: 'T.d. „á ökustund“' },
            },
          ],
        },
        { name: 'description', type: 'textarea', label: 'Lýsing', admin: { rows: 2 } },
        { name: 'highlight', type: 'checkbox', label: 'Merkja sem „Mælt með“' },
        {
          name: 'calculatorRole',
          type: 'select',
          label: 'Í reiknivélinni',
          defaultValue: 'once',
          options: [
            { label: 'Greitt einu sinni (t.d. ökuskóli, próf)', value: 'once' },
            { label: 'Margfaldað með fjölda ökutíma', value: 'perLesson' },
            { label: 'Ekki með í reiknivélinni', value: 'none' },
          ],
          admin: {
            description: 'Skiptir aðeins máli ef kveikt er á reiknivélinni hér fyrir neðan.',
          },
        },
      ],
    },
    {
      name: 'showCalculator',
      type: 'checkbox',
      label: 'Sýna reiknivél fyrir heildarkostnað',
      defaultValue: false,
      admin: {
        description:
          'Gesturinn velur fjölda ökutíma og sér samtöluna. Verðin koma úr liðunum hér fyrir ofan.',
      },
    },
    {
      name: 'calculator',
      type: 'group',
      label: 'Reiknivél',
      admin: { condition: (_, siblingData) => Boolean(siblingData?.showCalculator) },
      fields: [
        {
          name: 'heading',
          type: 'text',
          label: 'Fyrirsögn',
          admin: { description: 'Ef þetta er autt birtist „Hvað kostar ökunámið?“' },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'minLessons',
              type: 'number',
              label: 'Fæstir ökutímar',
              defaultValue: 15,
              min: 1,
              max: 100,
              admin: { width: '50%' },
            },
            {
              name: 'maxLessons',
              type: 'number',
              label: 'Flestir ökutímar',
              defaultValue: 30,
              min: 1,
              max: 100,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'volumeDiscounts',
          type: 'array',
          label: 'Magnafsláttur',
          labels: { singular: 'Þrep', plural: 'Þrep' },
          maxRows: 4,
          admin: {
            description:
              'Gildir um alla ökutímana þegar fjöldinn nær þrepinu, ekki um ökuskóla og próf. Hæsta þrepið sem næst gildir. Ef ekkert þrep er skráð er enginn magnafsláttur.',
          },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'fromLessons',
                  type: 'number',
                  label: 'Frá fjölda ökutíma',
                  required: true,
                  min: 1,
                  max: 100,
                  admin: { width: '50%' },
                },
                {
                  name: 'percent',
                  type: 'number',
                  label: 'Afsláttur í %',
                  required: true,
                  min: 0,
                  max: 100,
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          name: 'prepayPercent',
          type: 'number',
          label: 'Afsláttur í % ef greitt er fyrirfram',
          min: 0,
          max: 100,
          admin: {
            description:
              'Gestir geta þá hakað við „Ég greiði fyrirfram“. Gildir aðeins um ökutímana. Ef þetta er autt sést valið ekki.',
          },
        },
        {
          name: 'prepayTerms',
          type: 'textarea',
          label: 'Skilmálar fyrirframgreiðslu',
          admin: {
            rows: 2,
            condition: (_, siblingData) => Boolean(siblingData?.prepayPercent),
            description:
              'Birtist þegar hakað er við fyrirframgreiðslu, t.d. hvað fæst endurgreitt ef nemandi hættir.',
          },
        },
        {
          name: 'combineDiscounts',
          type: 'checkbox',
          label: 'Leggja afslættina saman',
          defaultValue: false,
          admin: {
            condition: (_, siblingData) => Boolean(siblingData?.prepayPercent),
            description: 'Ef ekki er hakað við þetta gildir aðeins sá afsláttur sem er hærri.',
          },
        },
      ],
    },
    {
      name: 'note',
      type: 'textarea',
      label: 'Smáa letrið',
      admin: { rows: 2, description: 'Birtist undir verðskránni, t.d. „Ökustund er 45 mínútur.“' },
    },
    buttons({ maxRows: 1, label: 'Hnappur undir verðskrá' }),
  ],
}

export const AboutBlock: Block = {
  slug: 'about',
  interfaceName: 'AboutBlock',
  labels: { singular: 'Um kennarann', plural: 'Um kennarann' },
  admin: { group: 'Efni' },
  fields: [
    {
      name: 'kicker',
      type: 'text',
      label: 'Lítill texti fyrir ofan',
      defaultValue: 'Ökukennarinn þinn',
    },
    { ...heading(), required: true, admin: { description: 'T.d. nafn kennarans.' } },
    { name: 'text', type: 'richText', label: 'Texti', editor: richText },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      label: 'Andlitsmynd',
      admin: {
        description:
          'Birtist stór við hliðina á textanum. Veldu áherslupunkt á andlitið í myndasafninu.',
      },
    },
    {
      name: 'facts',
      type: 'array',
      label: 'Staðreyndir',
      labels: { singular: 'Staðreynd', plural: 'Staðreyndir' },
      maxRows: 4,
      admin: { description: 'T.d. „12 ár“ og „í kennslu“. Birtast í röð undir textanum.' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Tala eða stutt orð',
              required: true,
              admin: { width: '40%' },
            },
            {
              name: 'label',
              type: 'text',
              label: 'Skýring',
              required: true,
              admin: { width: '60%' },
            },
          ],
        },
      ],
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'Algengar spurningar', plural: 'Algengar spurningar' },
  admin: { group: 'Efni' },
  fields: [
    heading('Algengar spurningar'),
    {
      name: 'items',
      type: 'array',
      label: 'Spurningar',
      labels: { singular: 'Spurning', plural: 'Spurningar' },
      minRows: 1,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#QuestionRowLabel' } },
      fields: [
        { name: 'question', type: 'text', label: 'Spurning', required: true },
        { name: 'answer', type: 'textarea', label: 'Svar', required: true, admin: { rows: 3 } },
      ],
    },
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Umsagnir', plural: 'Umsagnir' },
  admin: { group: 'Efni' },
  fields: [
    heading('Það sem nemendur segja'),
    {
      name: 'items',
      type: 'array',
      label: 'Umsagnir',
      labels: { singular: 'Umsögn', plural: 'Umsagnir' },
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'text', type: 'textarea', label: 'Umsögn', required: true, admin: { rows: 3 } },
        {
          type: 'row',
          fields: [
            { name: 'author', type: 'text', label: 'Frá hverjum?', admin: { width: '50%' } },
            {
              name: 'detail',
              type: 'text',
              label: 'Nánar',
              admin: { width: '50%', description: 'T.d. „Stóðst prófið 2026“' },
            },
          ],
        },
      ],
    },
  ],
}

export const FeatureBlock: Block = {
  slug: 'feature',
  interfaceName: 'FeatureBlock',
  labels: { singular: 'Mynd og texti', plural: 'Mynd og texti' },
  admin: { group: 'Efni' },
  fields: [
    { name: 'kicker', type: 'text', label: 'Lítill texti fyrir ofan' },
    { ...heading(), required: true },
    { name: 'text', type: 'textarea', label: 'Texti', admin: { rows: 3 } },
    {
      name: 'points',
      type: 'array',
      label: 'Punktar',
      labels: { singular: 'Punktur', plural: 'Punktar' },
      maxRows: 6,
      fields: [{ name: 'text', type: 'text', label: 'Texti', required: true }],
    },
    { name: 'media', type: 'upload', relationTo: 'media', label: 'Mynd' },
    {
      name: 'imageSide',
      type: 'radio',
      label: 'Mynd',
      defaultValue: 'right',
      admin: { layout: 'horizontal' },
      options: [
        { label: 'Hægra megin', value: 'right' },
        { label: 'Vinstra megin', value: 'left' },
      ],
    },
  ],
}

export const CarsBlock: Block = {
  slug: 'cars',
  interfaceName: 'CarsBlock',
  labels: { singular: 'Bílarnir', plural: 'Bílarnir' },
  admin: { group: 'Efni' },
  fields: [
    {
      name: 'kicker',
      type: 'text',
      label: 'Lítill texti fyrir ofan',
      defaultValue: 'Kennslubílarnir',
    },
    heading('Bílarnir sem þú lærir á'),
    intro,
    {
      name: 'cars',
      type: 'array',
      label: 'Bílar',
      labels: { singular: 'Bíll', plural: 'Bílar' },
      minRows: 1,
      maxRows: 3,
      admin: {
        description:
          'Ef bílarnir eru fleiri en einn getur fólk valið á milli þeirra með hnöppum. Sá fyrsti sést fyrst.',
        components: { RowLabel: '@/components/admin/RowLabel#NameRowLabel' },
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Hnappur',
              required: true,
              admin: { width: '40%', description: 'T.d. „Sjálfskiptur“' },
            },
            {
              name: 'name',
              type: 'text',
              label: 'Heiti bílsins',
              required: true,
              admin: { width: '60%', description: 'T.d. „Xpeng G6“' },
            },
          ],
        },
        { name: 'media', type: 'upload', relationTo: 'media', label: 'Mynd' },
        {
          name: 'cutout',
          type: 'checkbox',
          label: 'Bakgrunnurinn er klipptur út',
          defaultValue: false,
          admin: {
            description:
              'Hakaðu við þetta ef myndin er PNG eða WebP með gegnsæjum bakgrunni. Þá stendur bíllinn á ljósgrænum fleti. Best er að bíllinn snúi til hægri. Venjulegar myndir fylla allan flötinn.',
          },
        },
        { name: 'text', type: 'textarea', label: 'Texti', admin: { rows: 3 } },
        {
          name: 'points',
          type: 'array',
          label: 'Punktar',
          labels: { singular: 'Punktur', plural: 'Punktar' },
          maxRows: 6,
          fields: [{ name: 'text', type: 'text', label: 'Texti', required: true }],
        },
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  interfaceName: 'CtaBlock',
  labels: { singular: 'Hvatning (grænn borði)', plural: 'Hvatningar' },
  admin: { group: 'Efni' },
  fields: [
    { ...heading(), required: true },
    { name: 'text', type: 'textarea', label: 'Texti', admin: { rows: 2 } },
    {
      name: 'showPhone',
      type: 'checkbox',
      label: 'Sýna símanúmer sem hnapp',
      defaultValue: true,
      admin: { description: 'Símanúmerið kemur úr „Upplýsingar um fyrirtækið“.' },
    },
    buttons(),
  ],
}

export const TextBlock: Block = {
  slug: 'text',
  interfaceName: 'TextBlock',
  labels: { singular: 'Texti', plural: 'Textar' },
  admin: { group: 'Almennt' },
  fields: [{ name: 'content', type: 'richText', label: 'Texti', required: true, editor: richText }],
}

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  labels: { singular: 'Mynd', plural: 'Myndir' },
  admin: { group: 'Almennt' },
  fields: [
    { name: 'media', type: 'upload', relationTo: 'media', label: 'Mynd', required: true },
    { name: 'caption', type: 'text', label: 'Myndatexti' },
  ],
}

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlock',
  labels: { singular: 'Eyðublað', plural: 'Eyðublöð' },
  admin: { group: 'Almennt' },
  fields: [
    heading('Sendu mér línu'),
    intro,
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      label: 'Eyðublað',
      required: true,
      admin: { description: 'Eyðublöðum er breytt undir „Eyðublöð“ í valmyndinni.' },
    },
    {
      name: 'showContact',
      type: 'checkbox',
      label: 'Sýna símanúmer, netfang og þjónustusvæði við hliðina',
      defaultValue: true,
    },
  ],
}

export const pageBlocks: Block[] = [
  StepsBlock,
  OptionsBlock,
  PriceListBlock,
  CarsBlock,
  FeatureBlock,
  AboutBlock,
  TestimonialsBlock,
  FaqBlock,
  CtaBlock,
  TextBlock,
  MediaBlock,
  FormBlock,
].map(localizeBlock)
