import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import type { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { s3Storage } from '@payloadcms/storage-s3'
import { APIError, type CollectionBeforeValidateHook, type Plugin } from 'payload'

import type { Page } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

import { HONEYPOT_FIELD } from '@/blocks/Form/honeypot'

const SITE_NAME = 'Kristín Stefanía ökukennari'

const generateTitle: GenerateTitle<Page> = ({ doc }) =>
  doc?.title && doc.slug !== 'home' ? `${doc.title} | ${SITE_NAME}` : SITE_NAME

const generateURL: GenerateURL<Page> = ({ doc }) => {
  const url = getServerSideURL()
  return doc?.slug && doc.slug !== 'home' ? `${url}/${doc.slug}` : url
}

// Ruslpóstvörn: falinn reitur sem fólk sér ekki en vélmenni fylla út. Sé hann útfylltur er skilaboðunum hafnað.
const rejectSpam: CollectionBeforeValidateHook = ({ data, operation }) => {
  if (operation !== 'create' || !Array.isArray(data?.submissionData)) return data
  const rows = data.submissionData as { field?: string; value?: string }[]
  if (rows.some((row) => row?.field === HONEYPOT_FIELD && row.value)) {
    throw new APIError('Ekki tókst að senda skilaboðin.', 400)
  }
  return { ...data, submissionData: rows.filter((row) => row?.field !== HONEYPOT_FIELD) }
}

// Myndir fara í Supabase Storage (S3-samhæft) þegar lyklarnir eru til staðar, annars í public/media.
const useS3 = Boolean(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID)

export const plugins: Plugin[] = [
  seoPlugin({ generateTitle, generateURL }),
  formBuilderPlugin({
    fields: {
      payment: false,
      country: false,
      state: false,
      number: false,
    },
    formOverrides: {
      labels: { singular: 'Eyðublað', plural: 'Eyðublöð' },
      admin: { group: 'Eyðublöð' },
    },
    formSubmissionOverrides: {
      labels: { singular: 'Innsend skilaboð', plural: 'Innsend skilaboð' },
      admin: {
        group: 'Eyðublöð',
        description: 'Öll skilaboð sem send eru í gegnum eyðublöð á vefnum.',
      },
      hooks: { beforeValidate: [rejectSpam] },
    },
  }),
  s3Storage({
    enabled: useS3,
    collections: { media: true },
    bucket: process.env.S3_BUCKET || '',
    clientUploads: true,
    config: {
      endpoint: process.env.S3_ENDPOINT,
      region: process.env.S3_REGION,
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
      },
    },
  }),
]
