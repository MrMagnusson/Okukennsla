import type { Block, Field, Validate } from 'payload'

/**
 * Merkir alla texta-reiti sem „localized“ svo hægt sé að skrifa þá bæði á íslensku og ensku.
 * Uppbyggingin (röð kafla, myndir, verð, slóðir) er sameiginleg; aðeins textinn er tvöfaldur.
 * Ef enska vantar birtist íslenskan (fallback).
 */
const TEXT_TYPES = new Set(['text', 'textarea', 'richText'])
const ALWAYS_SKIP = new Set(['price', 'url'])
const DEFAULT_LOCALE = 'is'

/**
 * Skyldureitir eru aðeins skylda á íslensku. Á ensku má skilja reit eftir tóman;
 * þá birtist íslenski textinn í staðinn. Annars væri ekki hægt að vista enska útgáfu
 * nema þýða allt í einu.
 */
const requiredInDefaultLocaleOnly = (field: Field): Field => {
  const original = 'validate' in field ? (field.validate as Validate | undefined) : undefined
  const validate: Validate = (value, options) => {
    const locale = options?.req?.locale
    const empty = value === undefined || value === null || value === ''
    if (empty)
      return locale && locale !== DEFAULT_LOCALE ? true : 'Þennan reit þarf að fylla út á íslensku.'
    return original ? original(value, options) : true
  }
  return { ...field, required: false, validate } as Field
}

export const localizeFields = (fields: Field[], skip: string[] = []): Field[] => {
  const skipSet = new Set([...ALWAYS_SKIP, ...skip])
  const walk = (field: Field): Field => {
    if ('name' in field && TEXT_TYPES.has(field.type)) {
      if (skipSet.has(field.name)) return field
      const localized = { ...field, localized: true } as Field
      return 'required' in field && field.required
        ? requiredInDefaultLocaleOnly(localized)
        : localized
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
