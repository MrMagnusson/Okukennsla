const map: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ú: 'u',
  ý: 'y',
  ð: 'd',
  þ: 'th',
  æ: 'ae',
  ö: 'o',
}

/** Breytir t.d. „Hafa samband“ í „hafa-samband“ og „Verðskrá“ í „verdskra“. */
export const toSlug = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[áéíóúýðþæö]/g, (c) => map[c] ?? c)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
