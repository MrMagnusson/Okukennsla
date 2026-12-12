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
              admin: { width: '25%', description: 'T.d. „14500 kr.“ Þúsundapunktur bætist við sjálfkrafa.' },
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
          'Birtist í hring við nafnið, svo nemendur viti hver kemur á bílnum. Best er mynd þar sem andlitið er í miðjunni.',
      },
    },
    {
      name: 'quote',
      type: 'group',
      label: 'Umsögn (valkvætt)',
      admin: { description: 'Skildu eftir autt ef engin umsögn á að birtast.' },
      fields: [
        { name: 'text', type: 'textarea', label: 'Umsögn', admin: { rows: 3 } },
        { name: 'author', type: 'text', label: 'Frá hverjum?' },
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
  AboutBlock,
  FaqBlock,
  CtaBlock,
  TextBlock,
  MediaBlock,
  FormBlock,
].map(localizeBlock)
