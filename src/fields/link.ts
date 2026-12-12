import type { Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'

type LinkOptions = {
  disableLabel?: boolean
  overrides?: Partial<GroupField>
}

/**
 * Tengill sem vísar annaðhvort á síðu á vefnum eða á slóð (t.d. tel:, mailto: eða aðra vefsíðu).
 */
export const link = ({ disableLabel = false, overrides = {} }: LinkOptions = {}): Field => {
  const result: GroupField = {
    name: 'link',
    type: 'group',
    label: 'Tengill',
    admin: { hideGutter: true },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'type',
            type: 'radio',
            label: 'Hvert á tengillinn að vísa?',
            defaultValue: 'reference',
            admin: { layout: 'horizontal', width: '50%' },
            options: [
              { label: 'Á síðu á vefnum', value: 'reference' },
              { label: 'Á aðra slóð', value: 'custom' },
            ],
          },
          {
            name: 'newTab',
            type: 'checkbox',
            label: 'Opna í nýjum flipa',
            admin: { width: '50%', style: { alignSelf: 'flex-end' } },
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'reference',
            type: 'relationship',
            label: 'Síða',
            relationTo: ['pages'],
            required: true,
            admin: {
              width: '50%',
              condition: (_, siblingData) => siblingData?.type === 'reference',
            },
          },
          {
            name: 'url',
            type: 'text',
            label: 'Slóð',
            required: true,
            admin: {
              width: '50%',
              description:
                'T.d. https://facebook.com/…, tel:+3548881234 eða mailto:netfang@dæmi.is',
              condition: (_, siblingData) => siblingData?.type === 'custom',
            },
          },
          ...(disableLabel
            ? []
            : [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Texti á tengli',
                  required: true,
                  admin: { width: '50%' },
                } satisfies Field,
              ]),
        ],
      },
    ],
  }

  return deepMerge(result, overrides)
}
