import { cache } from 'react'

import { defaultLocale, type Locale } from './config'
import { getDictionary } from './dictionary'

// Tungumál beiðninnar. Sett í útliti og síðu (út frá slóðinni) og lesið í íhlutum neðar.
const store = cache(() => ({ locale: defaultLocale as Locale }))

export const setLocale = (locale: Locale) => {
  store().locale = locale
}
export const getLocale = (): Locale => store().locale
export const getT = () => getDictionary(getLocale())
