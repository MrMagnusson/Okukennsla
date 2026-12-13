import type { Field } from 'payload'

import { buttons } from '@/fields/linkGroup'
import { localizeFields } from '@/fields/localize'

const heroField: Field = {
  name: 'hero',
  type: 'group',
  label: false,
  fields: [
    {
      name: 'type',
      type: 'radio',
      label: 'Útlit',
      defaultValue: 'image',
      required: true,
      admin: { layout: 'horizontal' },
      options: [
        { label: 'Stór, með mynd', value: 'image' },
        { label: 'Einföld fyrirsögn', value: 'simple' },
        { label: 'Enginn efsti hluti', value: 'none' },
      ],
    },
    {
      name: 'heading',
      type: 'textarea',
      label: 'Fyrirsögn',
      required: true,
      admin: {
        rows: 2,
        description: 'Stutt og skýrt. Ýttu á Enter ef þú vilt ráða hvar línan brotnar.',
        condition: (_, s) => s?.type !== 'none',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Inngangstexti',
      admin: { rows: 3, condition: (_, s) => s?.type !== 'none' },
    },
    buttons({ admin: { condition: (_: unknown, s: { type?: string }) => s?.type !== 'none' } }),
    {
      name: 'highlights',
      type: 'array',
      label: 'Stuttir punktar undir hnöppunum',
      labels: { singular: 'Punktur', plural: 'Punktar' },
      maxRows: 4,
      admin: {
        description: 'T.d. „Ég sæki þig“. Hafðu þá stutta, 2–4 orð. Má vera autt.',
        condition: (_, s) => s?.type === 'image',
      },
      fields: [{ name: 'text', type: 'text', label: 'Texti', required: true }],
    },
    {
      name: 'media',
      type: 'upload',
      label: 'Mynd',
      relationTo: 'media',
      admin: {
        description:
          'Myndin fyllir efsta hlutann, hægra megin við textann. Smelltu á myndina í myndasafninu og veldu áherslupunkt (t.d. andlit eða bíl) svo hann haldist alltaf sýnilegur.',
        condition: (_, s) => s?.type === 'image',
      },
    },
  ],
}

export const hero: Field = localizeFields([heroField])[0]
