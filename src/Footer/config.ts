import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { localizeFields } from '@/fields/localize'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Fótur',
  admin: { group: 'Stillingar', description: 'Neðst á öllum síðum.' },
  access: { read: () => true },
  fields: localizeFields([
    {
      name: 'text',
      type: 'textarea',
      label: 'Stuttur texti',
      admin: { rows: 2, description: 'T.d. ein setning um kennsluna.' },
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Tenglar',
      labels: { singular: 'Tengill', plural: 'Tenglar' },
      maxRows: 8,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#LinkRowLabel' } },
      fields: [link()],
    },
  ]),
  hooks: { afterChange: [revalidateGlobal('footer')] },
}
