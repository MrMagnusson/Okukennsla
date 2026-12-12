import { postgresAdapter } from '@payloadcms/db-postgres'
import { is } from '@payloadcms/translations/languages/is'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { Settings } from './globals/Settings'
import { migrations } from './migrations'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    importMap: { baseDir: path.resolve(dirname) },
    user: Users.slug,
    meta: { titleSuffix: ' – Vefstjórn' },
    livePreview: {
      breakpoints: [
        { label: 'Sími', name: 'mobile', width: 375, height: 667 },
        { label: 'Spjaldtölva', name: 'tablet', width: 768, height: 1024 },
        { label: 'Tölva', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  // Efnið er á íslensku og ensku. Þar sem enska vantar birtist íslenskan.
  localization: {
    locales: [
      { code: 'is', label: 'Íslenska' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'is',
    fallback: true,
  },
  i18n: {
    supportedLanguages: { is },
    fallbackLanguage: 'is',
  },
  editor: defaultLexical,
  db: postgresAdapter({
    // Neon í gegnum Vercel setur DATABASE_URL (eða POSTGRES_URL) sjálfkrafa.
    pool: { connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || '' },
    // Breytingar á gagnagrunni fara alltaf í gegnum migrations (npm run payload migrate:create).
    push: false,
    // Í framleiðslu er gagnagrunnurinn uppfærður með „payload migrate“ (sjá „ci“ í package.json).
    prodMigrations: migrations,
  }),
  collections: [Pages, Media, Users],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Settings, Header, Footer],
  plugins,
  secret: process.env.PAYLOAD_SECRET || '',
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        if (req.user) return true
        const secret = process.env.CRON_SECRET
        if (!secret) return false
        return req.headers.get('authorization') === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
