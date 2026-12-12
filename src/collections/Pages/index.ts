import type { CollectionConfig } from 'payload'

import { slugField } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { pageBlocks } from '@/blocks/configs'
import { hero } from '@/heros/config'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import { toSlug } from '@/utilities/slugify'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: 'Síða', plural: 'Síður' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: { title: true, slug: true },
  admin: {
    group: 'Vefurinn',
    description:
      'Hver síða er sett saman úr köflum. Smelltu á „Forskoða“ (augað efst til hægri) til að sjá breytingar um leið og þú skrifar.',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => generatePreviewPath({ slug: data?.slug, req }),
    },
    preview: (data, { req }) => generatePreviewPath({ slug: data?.slug as string, req }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Heiti síðu',
      required: true,
      localized: true,
      admin: { description: 'Birtist í valmynd og vafraflipa. Forsíðan heitir „Forsíða“.' },
    },
    {
      type: 'tabs',
      tabs: [
        { label: 'Efst á síðu', fields: [hero] },
        {
          label: 'Efni síðunnar',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Kaflar',
              labels: { singular: 'kafla', plural: 'Kaflar' },
              blocks: pageBlocks,
              admin: {
                initCollapsed: true,
                description:
                  'Bættu við köflum með „Bæta við kafla“. Dragðu kafla til að breyta röðinni.',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'Leitarvélar',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Birt',
      admin: { position: 'sidebar', readOnly: true },
    },
    slugField({
      useAsSlug: 'title',
      slugify: ({ valueToSlugify }) =>
        typeof valueToSlugify === 'string' ? toSlug(valueToSlugify) : undefined,
    }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: { autosave: { interval: 375 }, schedulePublish: true },
    maxPerDoc: 30,
  },
}
