import type { CollectionConfig } from 'payload'

import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Mynd', plural: 'Myndir' },
  folders: true,
  admin: {
    group: 'Vefurinn',
    description:
      'Allar myndir á vefnum. Þú getur líka hlaðið upp mynd beint þar sem hún á að birtast.',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Lýsing á mynd',
      required: true,
      admin: {
        description:
          'Stutt lýsing fyrir blinda og leitarvélar, t.d. „Kristín við kennslubílinn í Hafnarfirði“.',
      },
    },
  ],
  upload: {
    // Á Vercel eru myndir vistaðar í Supabase Storage (sjá payload.config.ts). Þessi mappa er aðeins notuð í þróun.
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'thumbnail', width: 300 },
      { name: 'medium', width: 900 },
      { name: 'large', width: 1600 },
      { name: 'og', width: 1200, height: 630, crop: 'center' },
    ],
  },
}
