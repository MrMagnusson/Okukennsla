import type { Form as FormType } from '@payloadcms/plugin-form-builder/types'
import React from 'react'

import type { FormBlock as FormBlockProps } from '@/payload-types'

import { formatPhone, phoneHref } from '@/utilities/contact'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'
import { getT } from '@/i18n/server'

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

  const t = getT()
  const linkClass =
    'hover:text-pine hover:underline decoration-coral decoration-2 underline-offset-4'

  return (
    <Section>
      <div
        className={cn(
          'grid gap-10',
          hasContact && 'lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-12',
        )}
      >
        <div className="bg-white rounded-lg border border-line/70 shadow-soft p-6 md:p-10">
          <SectionHeading heading={heading} intro={intro} className="mb-8" />
          <ContactForm form={form as unknown as FormType} />
        </div>
        {hasContact && settings && (
          <aside className="self-start rounded-lg bg-sage p-6 md:p-8 lg:sticky lg:top-24">
            <p className="font-display font-semibold text-lg">{settings.name}</p>
            {settings.tagline && <p className="text-muted">{settings.tagline}</p>}
            <dl className="mt-6 space-y-5 border-t border-line pt-6">
              {settings.phone && (
                <div>
                  <dt className="text-sm text-muted">{t.phone}</dt>
                  <dd>
                    <a
                      className={cn(
                        'font-display font-semibold text-2xl text-pine tabular-nums',
                        linkClass,
                      )}
                      href={phoneHref(settings.phone)}
                    >
                      {formatPhone(settings.phone)}
                    </a>
                    {settings.phoneHours && (
                      <span className="block text-sm text-muted">{settings.phoneHours}</span>
                    )}
                  </dd>
                </div>
              )}
              {settings.email && (
                <div>
                  <dt className="text-sm text-muted">{t.email}</dt>
                  <dd>
                    <a
                      className={cn('font-semibold break-all', linkClass)}
                      href={`mailto:${settings.email}`}
                    >
                      {settings.email}
                    </a>
                  </dd>
                </div>
              )}
              {settings.serviceArea && (
                <div>
                  <dt className="text-sm text-muted">{t.serviceArea}</dt>
                  <dd className="font-semibold">{settings.serviceArea}</dd>
                </div>
              )}
            </dl>
          </aside>
        )}
      </div>
    </Section>
  )
}
