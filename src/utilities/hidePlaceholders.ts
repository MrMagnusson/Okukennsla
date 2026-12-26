import type { Page } from '@/payload-types'

import { getT } from '@/i18n/server'

type Block = NonNullable<Page['layout']>[number]
type RichText = NonNullable<Extract<Block, { blockType: 'text' }>['content']>

/** Óútfylltur sýnitexti úr vefstjórninni, t.d. „[SVAR]“ eða „Kostar um [VERÐ] kr.“. */
const isPlaceholder = (value?: string | null): boolean => Boolean(value && /\[[^\]]+\]/.test(value))

const clean = <T extends string | null | undefined>(value: T) =>
  isPlaceholder(value) ? undefined : value

const nodeText = (node: unknown): string => {
  const { text, children } = (node || {}) as { text?: string; children?: unknown[] }
  return text ?? (children || []).map(nodeText).join('')
}

/** Fellir burt efnisgreinar með sýnitexta. Skilar undefined ef enginn texti er eftir. */
const cleanRichText = <T extends RichText | null | undefined>(value: T): T | undefined => {
  if (!value) return value
  const children = value.root.children.filter((node) => !isPlaceholder(nodeText(node)))
  if (!children.length) return undefined
  return { ...value, root: { ...value.root, children } }
}

const cleanPoints = <T extends { text?: string | null }>(points?: T[] | null) =>
  (points || []).filter((point) => !isPlaceholder(point.text))

/** Skilar null ef ekkert er eftir í kaflanum sem á erindi við gesti. */
const cleanBlock = (block: Block): Block | null => {
  switch (block.blockType) {
    case 'steps':
      return {
        ...block,
        intro: clean(block.intro),
        finish: clean(block.finish),
        items: (block.items || [])
          .filter((item) => !isPlaceholder(item.title))
          .map((item) => ({ ...item, text: clean(item.text) })),
      } as Block
    case 'options':
      return {
        ...block,
        items: (block.items || [])
          .filter((item) => !isPlaceholder(item.title))
          .map((item) => ({
            ...item,
            kicker: clean(item.kicker),
            text: clean(item.text),
            fit: clean(item.fit),
          })),
      } as Block
    case 'priceList':
      // Liðurinn sjálfur sést áfram, svo gestir haldi ekki að hann sé innifalinn eða ókeypis.
      return {
        ...block,
        intro: clean(block.intro),
        note: clean(block.note),
        calculator: block.calculator && {
          ...block.calculator,
          heading: clean(block.calculator.heading),
          prepayTerms: clean(block.calculator.prepayTerms),
        },
        items: (block.items || [])
          .filter((item) => !isPlaceholder(item.name))
          .map((item) => ({
            ...item,
            price: isPlaceholder(item.price) ? getT().priceMissing : item.price,
            unit: isPlaceholder(item.price) ? undefined : clean(item.unit),
            description: clean(item.description),
          })),
      } as Block
    case 'about': {
      const text = cleanRichText(block.text)
      const facts = (block.facts || []).filter(
        (fact) => !isPlaceholder(fact.value) && !isPlaceholder(fact.label),
      )
      // Mynd og nafn ein og sér segja ekkert; kaflinn birtist um leið og eitthvað er fyllt út.
      if (!text && !facts.length) return null
      return { ...block, text, facts } as Block
    }
    case 'testimonials': {
      const items = (block.items || [])
        .filter((item) => item.text && !isPlaceholder(item.text))
        .map((item) => ({ ...item, author: clean(item.author), detail: clean(item.detail) }))
      return items.length ? ({ ...block, items } as Block) : null
    }
    case 'cars':
      return {
        ...block,
        intro: clean(block.intro),
        cars: (block.cars || [])
          .filter((car) => !isPlaceholder(car.name))
          .map((car) => ({ ...car, text: clean(car.text), points: cleanPoints(car.points) })),
      } as Block
    case 'feature':
      return { ...block, text: clean(block.text), points: cleanPoints(block.points) } as Block
    case 'faq': {
      const items = (block.items || []).filter(
        (item) => !isPlaceholder(item.question) && !isPlaceholder(item.answer),
      )
      return items.length ? ({ ...block, items } as Block) : null
    }
    case 'cta':
      return { ...block, text: clean(block.text) } as Block
    case 'text': {
      const content = cleanRichText(block.content)
      return content ? ({ ...block, content } as Block) : null
    }
    default:
      return block
  }
}

/**
 * Felur óútfylltan sýnitexta í hornklofum fyrir gestum. Hann sést áfram í vefstjórninni og í
 * forskoðun, svo eigandinn sjái hvað vantar.
 */
export const hidePlaceholders = (blocks: Page['layout']): Page['layout'] =>
  (blocks || []).map(cleanBlock).filter((block): block is Block => block !== null)
