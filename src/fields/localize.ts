import type { Block, Field } from 'payload'

/**
 * Merkir alla texta-reiti sem „localized“ svo hægt sé að skrifa þá bæði á íslensku og ensku.
 * Uppbyggingin (röð kafla, myndir, verð, slóðir) er sameiginleg; aðeins textinn er tvöfaldur.
 * Ef enska vantar birtist íslenskan (fallback).
 */
const TEXT_TYPES = new Set(['text', 'textarea', 'richText'])
const ALWAYS_SKIP = new Set(['price', 'url'])

export const localizeFields = (fields: Field[], skip: string[] = []): Field[] => {
  const skipSet = new Set([...ALWAYS_SKIP, ...skip])
  const walk = (field: Field): Field => {
    if ('name' in field && TEXT_TYPES.has(field.type)) {
      return skipSet.has(field.name) ? field : ({ ...field, localized: true } as Field)
    }
    if (field.type === 'tabs') {
      return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: tab.fields.map(walk) })) }
    }
    if ('fields' in field && Array.isArray(field.fields)) {
      return { ...field, fields: field.fields.map(walk) } as Field
    }
    return field
  }
  return fields.map(walk)
}

export const localizeBlock = (block: Block): Block => ({
  ...block,
  fields: localizeFields(block.fields),
})
