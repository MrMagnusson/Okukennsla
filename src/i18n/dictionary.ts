import type { Locale } from './config'

/** Fastir textar vefsins (ekki úr vefstjórninni). */
const is = {
  skipToContent: 'Fara beint í efni',
  homeSuffix: 'forsíða',
  mainNav: 'Aðalvalmynd',
  menu: 'Valmynd',
  openMenu: 'Opna valmynd',
  closeMenu: 'Loka valmynd',
  language: 'Tungumál',
  contact: 'Hafðu samband',
  phone: 'Sími',
  email: 'Netfang',
  serviceArea: 'Þjónustusvæði',
  onTheWeb: 'Á vefnum',
  callUs: 'Hringdu í',
  recommended: 'Mælt með',
  priceList: 'Verðskrá',
  formErrorServer: 'Ekki tókst að senda skilaboðin. Reyndu aftur eða hringdu.',
  formErrorNetwork: 'Ekki tókst að senda skilaboðin. Athugaðu nettenginguna og reyndu aftur.',
  formThanks: 'Takk! Skilaboðin eru komin til mín.',
  formHoneypot: 'Vefsíða (ekki fylla út)',
  formSending: 'Sendi…',
  formSend: 'Senda',
  formRequired: 'Þennan reit þarf að fylla út',
  notFoundTitle: 'Þessi leið er lokuð',
  notFoundText: 'Síðan sem þú leitaðir að finnst ekki. Kannski var hún færð eða henni eytt.',
  backHome: 'Aftur á forsíðu',
}

export type Dictionary = typeof is

const en: Dictionary = {
  skipToContent: 'Skip to content',
  homeSuffix: 'home',
  mainNav: 'Main menu',
  menu: 'Menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  language: 'Language',
  contact: 'Get in touch',
  phone: 'Phone',
  email: 'Email',
  serviceArea: 'Service area',
  onTheWeb: 'Links',
  callUs: 'Call',
  recommended: 'Recommended',
  priceList: 'Prices',
  formErrorServer: 'Your message could not be sent. Please try again or call.',
  formErrorNetwork: 'Your message could not be sent. Check your connection and try again.',
  formThanks: 'Thank you! Your message has been received.',
  formHoneypot: 'Website (leave empty)',
  formSending: 'Sending…',
  formSend: 'Send',
  formRequired: 'This field is required',
  notFoundTitle: 'This road is closed',
  notFoundText: 'The page you were looking for does not exist. It may have been moved or deleted.',
  backHome: 'Back to the home page',
}

export const dictionaries: Record<Locale, Dictionary> = { is, en }
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale]
