import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import React from 'react'

import type { FormBlock as FormBlockProps } from '@/payload-types'

import { phoneHref } from '@/utilities/contact'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'

import { Section, SectionHeading } from '../Section'
import { ContactForm } from './Component'

export const FormBlock: React.FC<FormBlockProps> = async ({
  heading,
  intro,
  form,
  showContact,
}) => {
  if (!form || typeof form !== 'object') return null
  const settings = showContact ? await getCachedGlobal('settings', 0)() : null
  const hasContact = Boolean(settings?.phone || settings?.email || settings?.serviceArea)

  return (
    <Section>
      <div
        className={cn(
          'grid gap-12',
          hasContact && 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20',
        )}
      >
        <div className="self-start">
          <SectionHeading heading={heading} intro={intro} />
          {hasContact && settings && (
            <dl className="mt-10 space-y-6 border-t-4 border-ink pt-6">
              {settings.phone && (
                <div>
                  <dt className="text-muted">Sími</dt>
                  <dd>
                    <a
                      className="font-display font-bold text-3xl hover:underline decoration-sign"
                      href={phoneHref(settings.phone)}
                    >
                      {settings.phone}
                    </a>
                    {settings.phoneHours && (
                      <span className="block text-muted">{settings.phoneHours}</span>
                    )}
                  </dd>
                </div>
              )}
              {settings.email && (
                <div>
                  <dt className="text-muted">Netfang</dt>
                  <dd>
                    <a
                      className="text-xl font-semibold break-all hover:underline decoration-sign"
                      href={`mailto:${settings.email}`}
                    >
                      {settings.email}
                    </a>
                  </dd>
                </div>
              )}
              {settings.serviceArea && (
                <div>
                  <dt className="text-muted">Þjónustusvæði</dt>
                  <dd className="text-xl font-semibold">{settings.serviceArea}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
        <div className={cn(hasContact && 'lg:bg-paper lg:p-10 lg:rounded-md')}>
          <ContactForm form={form as unknown as FormType} />
        </div>
      </div>
    </Section>
  )
}
