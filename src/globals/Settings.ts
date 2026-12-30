import type { GlobalConfig } from 'payload'

import { localizeFields } from '@/fields/localize'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Upplýsingar um fyrirtækið',
  admin: {
    group: 'Stillingar',
    description: 'Þessar upplýsingar birtast víða á vefnum, t.d. í haus, fæti og á sambandssíðu.',
  },
  access: { read: () => true },
  fields: localizeFields(
    [
      {
        type: 'row',
        fields: [
          { name: 'name', type: 'text', label: 'Nafn', required: true, admin: { width: '50%' } },
          {
            name: 'tagline',
            type: 'text',
            label: 'Starfsheiti',
            admin: { width: '50%', description: 'Birtist undir nafninu efst á síðunni.' },
          },
        ],
      },
      {
        type: 'row',
        fields: [
          {
            name: 'phone',
            type: 'text',
            label: 'Símanúmer',
            admin: { width: '50%', description: 'Eins og það á að birtast, t.d. „888 1234“.' },
          },
          { name: 'email', type: 'email', label: 'Netfang', admin: { width: '50%' } },
        ],
      },
      {
        name: 'phoneHours',
        type: 'text',
        label: 'Hvenær má hringja?',
        admin: { description: 'T.d. „Virka daga kl. 9–18“. Má vera autt.' },
      },
      {
        name: 'serviceArea',
        type: 'text',
        label: 'Þjónustusvæði',
        admin: { description: 'T.d. „Höfuðborgarsvæðið og Suðurnes“.' },
      },
      {
        type: 'row',
        fields: [
          { name: 'instagram', type: 'text', label: 'Instagram slóð', admin: { width: '50%' } },
          { name: 'facebook', type: 'text', label: 'Facebook slóð', admin: { width: '50%' } },
        ],
      },
      {
        name: 'englishEnabled',
        type: 'checkbox',
        label: 'Birta enska útgáfu vefsins',
        defaultValue: false,
        admin: {
          description:
            'Þegar hakað er við birtist val um tungumál efst á síðunni og enska útgáfan á /en. Skrifaðu enska textann fyrst: veldu „English“ efst í vefstjórninni. Þar sem enska vantar birtist íslenskan.',
        },
      },
      {
        name: 'siteClosed',
        type: 'checkbox',
        label: 'Loka vefnum fyrir gestum',
        defaultValue: false,
        admin: {
          description:
            'Þegar hakað er við sjá gestir aðeins stutta síðu með textanum hér fyrir neðan og leitarvélar eru beðnar um að birta vefinn ekki. Þú sérð vefinn áfram: smelltu á „Innskráning“ neðst á lokuðu síðunni.',
        },
      },
      {
        name: 'closedHeading',
        type: 'text',
        label: 'Fyrirsögn á lokaðri síðu',
        admin: { condition: (data) => Boolean(data?.siteClosed) },
      },
      {
        name: 'closedText',
        type: 'textarea',
        label: 'Texti á lokaðri síðu',
        admin: {
          condition: (data) => Boolean(data?.siteClosed),
          description: 'Símanúmerið birtist sjálfkrafa fyrir neðan textann.',
        },
      },
    ],
    ['name', 'phone', 'instagram', 'facebook'],
  ),
  hooks: { afterChange: [revalidateGlobal('settings')] },
}
