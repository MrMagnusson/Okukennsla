'use server'

import { getPayload } from '@/lib/payload'

export type ContactFormState = {
  success?: boolean
  error?: string
}

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const email = (formData.get('email') as string)?.trim()
  const subject = (formData.get('subject') as string)?.trim()
  const message = (formData.get('message') as string)?.trim()

  if (!email) return { error: 'Netfang er skylda' }
  if (!message) return { error: 'Skilaboð mega ekki vera tóm' }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) return { error: 'Netfang er ekki gilt' }

  try {
    const payload = await getPayload()
    await payload.create({
      collection: 'contact-submissions',
      data: { email, subject, message },
    })
    return { success: true }
  } catch {
    return { error: 'Villa kom upp. Vinsamlegast reyndu aftur síðar.' }
  }
}
