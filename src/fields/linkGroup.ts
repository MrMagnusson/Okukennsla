import type { ArrayField, Field } from 'payload'

import deepMerge from '@/utilities/deepMerge'
import { link } from './link'

/**
 * Listi af hnöppum (mest tveir). Fyrri hnappurinn er gulur, sá seinni með ramma.
 */
export const buttons = (overrides: Partial<ArrayField> = {}): Field =>
  deepMerge(
    {
      name: 'links',
      type: 'array',
      label: 'Hnappar',
      labels: { singular: 'Hnappur', plural: 'Hnappar' },
      maxRows: 2,
      admin: {
        description: 'Fyrri hnappurinn er áberandi (gulur), sá seinni hógværari.',
        initCollapsed: true,
        components: { RowLabel: '@/components/admin/RowLabel#LinkRowLabel' },
      },
      fields: [link()],
    } satisfies ArrayField,
    overrides,
  )
