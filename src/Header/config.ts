import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { localizeFields } from '@/fields/localize'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Valmynd',
  admin: { group: 'Stillingar', description: 'Tenglarnir efst á öllum síðum.' },
  access: { read: () => true },
  fields: localizeFields([
    {
      name: 'navItems',
      type: 'array',
      label: 'Tenglar',
      labels: { singular: 'Tengill', plural: 'Tenglar' },
      maxRows: 6,
      admin: { components: { RowLabel: '@/components/admin/RowLabel#LinkRowLabel' } },
      fields: [link()],
    },
    {
      name: 'showCta',
      type: 'checkbox',
      label: 'Sýna áberandi hnapp lengst til hægri (t.d. „Bóka tíma“)',
      defaultValue: true,
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Áberandi hnappurinn',
      admin: { condition: (data) => Boolean(data?.showCta) },
      fields: [link()],
    },
  ]),
  hooks: { afterChange: [revalidateGlobal('header')] },
}
