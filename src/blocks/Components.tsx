import React from 'react'

import type {
  AboutBlock as AboutProps,
  CtaBlock as CtaProps,
  FaqBlock as FaqProps,
  MediaBlock as MediaProps,
  OptionsBlock as OptionsProps,
  PriceListBlock as PriceListProps,
  StepsBlock as StepsProps,
  TextBlock as TextProps,
} from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { JsonLd } from '@/components/JsonLd'
import { Button } from '@/components/ui/button'
import { formatPhone, phoneHref } from '@/utilities/contact'
import { getLocale, getT } from '@/i18n/server'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { businessId, formatPrice, parsePrice, real } from '@/utilities/seo'
import { cn } from '@/utilities/ui'

import { Section, SectionHeading } from './Section'

const card = 'bg-white rounded-lg border border-line/70 shadow-soft'
const kickerClass = 'text-sm font-semibold text-clay'

/* ---------- Skref: tímalína eftir miðlínu vegar ---------- */
export const StepsBlock: React.FC<StepsProps> = ({ heading, intro, items }) => (
  <Section tone="white">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <SectionHeading heading={heading} intro={intro} className="lg:sticky lg:top-10 self-start" />
      <ol className="relative">
        <span aria-hidden className="absolute left-[15px] top-4 bottom-4 w-[3px] road-dash" />
        {(items || []).map((item, i) => (
          <li key={item.id || i} className="relative pl-16 pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute left-0 top-0.5 grid place-items-center size-[33px] bg-pine text-white text-sm font-semibold font-display rounded-md ring-4 ring-white"
            >
              {i + 1}
            </span>
            <h3 className="text-xl md:text-2xl">{item.title}</h3>
            {item.text && <p className="mt-2 text-muted max-w-xl">{item.text}</p>}
          </li>
        ))}
      </ol>
    </div>
  </Section>
)

/* ---------- Valkostir hlið við hlið ---------- */
export const OptionsBlock: React.FC<OptionsProps> = ({ heading, items }) => (
  <Section>
    <SectionHeading heading={heading} className="mb-10" />
    <div
      className={cn('grid gap-6', (items || []).length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}
    >
      {(items || []).map((item, i) => (
        <div key={item.id || i} className={cn(card, 'p-7 md:p-9 flex flex-col')}>
          {item.kicker && <p className={kickerClass}>{item.kicker}</p>}
          <h3 className="mt-2 text-2xl md:text-[1.75rem]">{item.title}</h3>
          {item.text && <p className="mt-4 text-ink-soft whitespace-pre-line">{item.text}</p>}
          {item.enableLink && item.link && (
            <CMSLink
              {...item.link}
              appearance="link"
              size="clear"
              className="mt-6 self-start text-base"
            />
          )}
        </div>
      ))}
    </div>
  </Section>
)

/* ---------- Verðskrá: einföld verðtafla ---------- */
export const PriceListBlock: React.FC<PriceListProps> = ({
  heading,
  intro,
  items,
  note,
  links,
}) => {
  const priced = (items || []).filter((item) => parsePrice(item.price) !== undefined)
  return (
    <Section>
      {priced.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'OfferCatalog',
            name: heading || getT().priceList,
            provider: { '@id': businessId() },
            itemListElement: priced.map((item) => ({
              '@type': 'Offer',
              name: item.name,
              description: real(item.description),
              price: parsePrice(item.price),
              priceCurrency: 'ISK',
              itemOffered: { '@type': 'Service', name: item.name },
            })),
          }}
        />
      )}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <SectionHeading heading={heading} intro={intro} className="self-start" />
        <div>
          <ul className={cn(card, 'divide-y divide-line/70 px-6 md:px-8')}>
            {(items || []).map((item, i) => (
              <li key={item.id || i} className="py-5 md:py-6">
                <div className="flex items-baseline gap-4">
                  <h3 className="text-lg md:text-xl flex items-center gap-3 flex-wrap">
                    {item.name}
                    {item.highlight && (
                      <span className="font-sans text-xs font-semibold bg-coral/15 text-clay px-2.5 py-1 rounded-full">
                        {getT().recommended}
                      </span>
                    )}
                  </h3>
                  <span
                    aria-hidden
                    className="flex-1 border-b-2 border-dotted border-line translate-y-[-5px] hidden sm:block"
                  />
                  <p className="ml-auto text-right shrink-0">
                    <span className="font-display font-semibold text-lg md:text-xl text-pine tabular-nums">
                      {formatPrice(item.price, getLocale())}
                    </span>
                    {item.unit && <span className="block text-sm text-muted">{item.unit}</span>}
                  </p>
                </div>
                {item.description && (
                  <p className="mt-1.5 text-muted max-w-xl">{item.description}</p>
                )}
              </li>
            ))}
          </ul>
          {note && (
            <p className="mt-5 text-muted whitespace-pre-line border-l-[3px] border-coral pl-4">
              {note}
            </p>
          )}
          {(links || []).length > 0 && (
            <div className="mt-8">
              {(links || []).map(({ link }, i) => (
                <CMSLink key={i} {...link} appearance="default" />
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Um kennarann: andlitsmynd við nafnið ---------- */
export const AboutBlock: React.FC<AboutProps> = ({ kicker, heading, text, media, quote }) => {
  const hasImage = media && typeof media === 'object'
  return (
    <Section tone="white">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="flex items-center gap-5 md:gap-6 self-start">
          {hasImage && (
            <div className="relative size-24 md:size-32 shrink-0 overflow-hidden rounded-full bg-sage ring-4 ring-white shadow-soft outline outline-1 outline-line">
              <Media fill resource={media} imgClassName="object-cover" size="128px" />
            </div>
          )}
          <div>
            {kicker && <p className={kickerClass}>{kicker}</p>}
            <h2 className="mt-1 text-3xl md:text-[2.5rem]">{heading}</h2>
          </div>
        </div>
        <div className="max-w-2xl">
          {text && <RichText data={text} enableGutter={false} className="prose-lg" />}
          {quote?.text && (
            <figure className="mt-10 rounded-lg bg-sage p-6 md:p-7">
              <blockquote className="text-lg md:text-xl font-medium text-ink whitespace-pre-line">
                {getT().quoteOpen}
                {quote.text}
                {getT().quoteClose}
              </blockquote>
              {quote.author && (
                <figcaption className="mt-3 text-muted">— {quote.author}</figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Algengar spurningar ---------- */
export const FaqBlock: React.FC<FaqProps> = ({ heading, items }) => {
  const answered = (items || []).filter((item) => real(item.question) && real(item.answer))
  return (
    <Section>
      {answered.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: answered.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          }}
        />
      )}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <SectionHeading heading={heading} className="self-start" />
        <div className={cn(card, 'divide-y divide-line/70 px-6 md:px-8')}>
          {(items || []).map((item, i) => (
            <details key={item.id || i} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden
                  className="relative mt-1.5 size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-pine after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-pine after:transition-transform group-open:after:scale-y-0"
                />
              </summary>
              <p className="pb-6 -mt-1 text-ink-soft max-w-2xl whitespace-pre-line">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Grænn hvatningarborði ---------- */
export const CtaBlock: React.FC<CtaProps> = async ({ heading, text, showPhone, links }) => {
  const settings = showPhone ? await getCachedGlobal('settings', 0)() : null
  return (
    <Section tone="pine" className="py-14 md:py-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-[2.5rem] text-white">{heading}</h2>
          {text && <p className="mt-4 text-lg text-white/75">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          {settings?.phone && (
            <Button asChild variant="light" size="lg">
              <a href={phoneHref(settings.phone)}>
                {getT().callUs} {formatPhone(settings.phone)}
              </a>
            </Button>
          )}
          {(links || []).map(({ link }, i) => (
            <CMSLink
              key={i}
              {...link}
              appearance={i === 0 && !settings?.phone ? 'light' : 'outlineLight'}
              size="lg"
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Texti ---------- */
export const TextBlock: React.FC<TextProps> = ({ content }) =>
  content ? (
    <Section className="py-12 md:py-16">
      <RichText data={content} enableGutter={false} className="max-w-3xl prose-lg" />
    </Section>
  ) : null

/* ---------- Mynd ---------- */
export const MediaBlock: React.FC<MediaProps> = ({ media, caption }) => (
  <Section className="py-10 md:py-14">
    <figure>
      <Media
        resource={media}
        imgClassName="w-full h-auto rounded-lg"
        size="(min-width: 1216px) 1136px, 100vw"
      />
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  </Section>
)
