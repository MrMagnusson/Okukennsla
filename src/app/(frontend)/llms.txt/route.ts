import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { Page } from '@/payload-types'

import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'
import { real } from '@/utilities/seo'
import { siteClosed } from '@/utilities/siteClosed'

/**
 * /llms.txt: samantekt á vefnum í hreinum texta fyrir gervigreind (ChatGPT, Claude, Perplexity o.fl.).
 * Allt kemur úr vefstjórninni, svo hún uppfærist sjálf. Sýnitexti eins og „[VERÐ]“ er ekki tekinn með.
 */
export const revalidate = 3600

type Node = { text?: string; children?: Node[]; type?: string }

const plainText = (node?: Node | null): string => {
  if (!node) return ''
  if (typeof node.text === 'string') return node.text
  const inner = (node.children || []).map(plainText).join('')
  return node.type === 'paragraph' || node.type === 'heading' ? `${inner}\n` : inner
}

const blockLines = (block: NonNullable<Page['layout']>[number]): string[] => {
  switch (block.blockType) {
    case 'steps':
      return [
        `### ${block.heading}`,
        ...(block.items || []).map(
          (i, n) => `${n + 1}. **${i.title}**${real(i.text) ? `: ${i.text}` : ''}`,
        ),
      ]
    case 'options':
      return [
        `### ${block.heading}`,
        ...(block.items || []).map((i) => `- **${i.title}**${real(i.text) ? `: ${i.text}` : ''}`),
      ]
    case 'priceList': {
      const rows = (block.items || [])
        .filter((i) => real(i.price))
        .map((i) => `- ${i.name}: ${i.price}${real(i.unit) ? ` (${i.unit})` : ''}`)
      if (!rows.length && !real(block.note)) return []
      return [
        `### ${block.heading || 'Verðskrá'}`,
        ...rows,
        ...(real(block.note) ? [block.note!] : []),
      ]
    }
    case 'about': {
      const text = real(plainText(block.text?.root as Node).trim())
      return [`### ${block.heading}`, ...(text ? [text] : [])]
    }
    case 'faq': {
      const qa = (block.items || []).filter((i) => real(i.question) && real(i.answer))
      if (!qa.length) return []
      return [
        `### ${block.heading || 'Algengar spurningar'}`,
        ...qa.flatMap((i) => [`**${i.question}**`, i.answer!, '']),
      ]
    }
    default:
      return []
  }
}

export async function GET() {
  if (await siteClosed()) {
    return new Response('Vefurinn er ekki opinn enn.\n', {
      headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
    })
  }

  const url = getServerSideURL()
  const [settings, payload] = await Promise.all([
    getCachedGlobal('settings', 0, 'is')().catch(() => null),
    getPayload({ config: configPromise }),
  ])
  const { docs: pages } = await payload.find({
    collection: 'pages',
    draft: false,
    depth: 0,
    limit: 100,
    pagination: false,
    overrideAccess: false,
    where: { _status: { equals: 'published' } },
  })

  const home = pages.find((p) => p.slug === 'home')
  const ordered = [...(home ? [home] : []), ...pages.filter((p) => p.slug !== 'home')]
  const link = (p: Page) => (p.slug === 'home' ? `${url}/` : `${url}/${p.slug}`)

  const lines: string[] = [
    `# ${settings?.name || 'Ökukennsla'}${real(settings?.tagline) ? ` – ${settings!.tagline}` : ''}`,
    '',
    `> ${real(home?.meta?.description) || real(home?.hero?.intro) || 'Ökukennsla á Íslandi.'}`,
    '',
    '## Upplýsingar',
    ...([
      real(settings?.serviceArea) && `- Þjónustusvæði: ${settings!.serviceArea}`,
      real(settings?.phone) && `- Sími: ${settings!.phone}`,
      real(settings?.phoneHours) && `- Símatími: ${settings!.phoneHours}`,
      real(settings?.email) && `- Netfang: ${settings!.email}`,
      `- Bóka tíma: ${url}/hafa-samband`,
      `- Tungumál kennslu: ${settings?.englishEnabled ? 'íslenska og enska' : 'íslenska'}`,
    ].filter(Boolean) as string[]),
    '',
    '## Síður',
    ...ordered.map(
      (p) =>
        `- [${p.title}](${link(p)})${real(p.meta?.description) ? `: ${p.meta!.description}` : ''}`,
    ),
    '',
  ]

  for (const page of ordered) {
    const body = (page.layout || []).flatMap((b) => {
      const l = blockLines(b)
      return l.length ? [...l, ''] : []
    })
    if (!body.length) continue
    lines.push(`## ${page.title} (${link(page)})`, '', ...body)
  }

  return new Response(lines.join('\n').replace(/\n{3,}/g, '\n\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
