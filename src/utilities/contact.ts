/** Breytir „888 1234“ í „tel:+3548881234“. */
export const phoneHref = (phone: string): string => {
  const digits = phone.replace(/[^\d+]/g, '')
  if (!digits) return '#'
  if (digits.startsWith('+')) return `tel:${digits}`
  return digits.length === 7 ? `tel:+354${digits}` : `tel:${digits}`
}
