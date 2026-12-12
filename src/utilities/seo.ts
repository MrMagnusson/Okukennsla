import { getServerSideURL } from './getURL'

/** Sýnitexti eins og „[SÍMANÚMER]“ á ekki erindi til leitarvéla. */
export const real = (value?: string | null): string | undefined =>
  value && value.trim() && !value.includes('[') ? value.trim() : undefined

/** Fast auðkenni fyrirtækisins í skipulögðum gögnum, svo kaflar geti vísað í það. */
export const businessId = () => `${getServerSideURL()}/#okukennsla`

/** „14.500 kr.“ → 14500. Skilar undefined ef verðið er ekki tala. */
export const parsePrice = (price?: string | null): number | undefined => {
  const value = real(price)
  if (!value) return undefined
  const digits = value.replace(/[^\d]/g, '')
  return digits ? Number(digits) : undefined
}

/** „888 1234“ → „+3548881234“. */
export const intlPhone = (phone?: string | null): string | undefined => {
  const value = real(phone)
  if (!value) return undefined
  const digits = value.replace(/[^\d+]/g, '')
  if (!digits) return undefined
  return digits.startsWith('+') ? digits : digits.length === 7 ? `+354${digits}` : digits
}
