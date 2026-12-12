/** Breytir „888 1234“ í „tel:+3548881234“. */
export const phoneHref = (phone: string): string => {
  const digits = phone.replace(/[^\d+]/g, '')
  if (!digits) return '#'
  if (digits.startsWith('+')) return `tel:${digits}`
  return digits.length === 7 ? `tel:+354${digits}` : `tel:${digits}`
}

/** Birtir íslenskt 7 stafa númer með bili: „7725867“ → „772 5867“. Annað helst óbreytt. */
export const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\s/g, '')
  return /^\d{7}$/.test(digits) ? `${digits.slice(0, 3)} ${digits.slice(3)}` : phone
}
