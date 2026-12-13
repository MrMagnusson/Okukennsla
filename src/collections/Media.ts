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
    {
      name: 'credit',
      type: 'text',
      label: 'Höfundur myndar',
      admin: {
        description:
          'Aðeins ef leyfi myndarinnar krefst þess, t.d. „Mynd: Jón Jónsson, CC BY-SA 4.0“. Birtist smátt á myndinni.',
      },
    },
  ],
  upload: {
    // Á Vercel eru myndir vistaðar í Vercel Blob (sjá plugins/index.ts). Þessi mappa er aðeins notuð í þróun.
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    mimeTypes: ['image/*'],
    // Of stórar myndir (t.d. beint úr myndavél) eru minnkaðar við upphleðslu.
    resizeOptions: { width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'thumbnail', width: 300 },
      { name: 'medium', width: 900 },
      { name: 'large', width: 1600 },
      { name: 'og', width: 1200, height: 630, crop: 'center' },
    ],
  },
}
