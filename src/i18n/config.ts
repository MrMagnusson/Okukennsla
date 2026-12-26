export const locales = ['is', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'is'

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value)

/** Íslenska er á rótinni (/verdskra), enska undir /en (/en/verdskra). */
export const localizePath = (href: string, locale: Locale): string => {
  if (locale === defaultLocale || !href.startsWith('/') || href.startsWith('//')) return href
  if (/^\/(api|admin|next|_next)(\/|$|\?)/.test(href)) return href
  if (
    href === '/en' ||
    href.startsWith('/en/') ||
    href.startsWith('/en?') ||
    href.startsWith('/en#')
  )
    return href
  return href === '/' ? '/en' : `/en${href}`
}

/**
 * Slóðin eins og gesturinn sér hana. Á Vercel skilar usePathname innri slóðinni (/is/verdskra)
 * á síðum sem eru smíðaðar fyrir fram, sjá src/proxy.ts.
 */
export const publicPath = (pathname: string): string =>
  pathname === '/is' ? '/' : pathname.startsWith('/is/') ? pathname.slice(3) : pathname

/** Sama síða á hinu tungumálinu. */
export const switchLocalePath = (pathname: string, target: Locale): string => {
  const path = publicPath(pathname)
  const base = path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) : path
  return localizePath(base, target)
}

export const ogLocale: Record<Locale, string> = { is: 'is_IS', en: 'en_US' }
