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
import { Button } from '@/components/ui/button'
import { phoneHref } from '@/utilities/contact'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'

import { Section, SectionHeading } from './Section'

/* ---------- Skref: tímalína eftir miðlínu vegar ---------- */
export const StepsBlock: React.FC<StepsProps> = ({ heading, intro, items }) => (
  <Section tone="paper">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <SectionHeading heading={heading} intro={intro} className="lg:sticky lg:top-10 self-start" />
      <ol className="relative">
        <span aria-hidden className="absolute left-[11px] top-3 bottom-3 w-1 road-dash" />
        {(items || []).map((item, i) => (
          <li key={item.id || i} className="relative pl-14 pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute left-0 top-1 grid place-items-center size-[26px] bg-ink text-white text-xs font-bold rounded-[4px]"
            >
              {i + 1}
            </span>
            <h3 className="text-2xl md:text-[1.75rem]">{item.title}</h3>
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
    <SectionHeading heading={heading} className="mb-12" />
    <div
      className={cn(
        'grid gap-10 md:gap-12',
        (items || []).length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2',
      )}
    >
      {(items || []).map((item, i) => (
        <div key={item.id || i} className="border-t-4 border-ink pt-6">
          {item.kicker && <p className="font-semibold text-muted">{item.kicker}</p>}
          <h3 className="mt-1 text-3xl md:text-4xl">{item.title}</h3>
          {item.text && <p className="mt-4 text-ink-soft whitespace-pre-line">{item.text}</p>}
          {item.enableLink && item.link && (
            <CMSLink {...item.link} appearance="link" size="clear" className="mt-5 text-base" />
          )}
        </div>
      ))}
    </div>
  </Section>
)

/* ---------- Verðskrá: eins og verðtafla, ekki spjöld ---------- */
export const PriceListBlock: React.FC<PriceListProps> = ({
  heading,
  intro,
  items,
  note,
  links,
}) => (
  <Section>
    <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
      <SectionHeading heading={heading} intro={intro} className="self-start" />
      <div>
        <ul className="border-t-4 border-ink">
          {(items || []).map((item, i) => (
            <li key={item.id || i} className="border-b border-line py-6">
              <div className="flex items-baseline gap-4">
                <h3 className="text-2xl flex items-center gap-3 flex-wrap">
                  {item.name}
                  {item.highlight && (
                    <span className="font-sans text-xs font-semibold bg-sign text-ink px-2 py-1 rounded-[3px] tracking-wide">
                      Mælt með
                    </span>
                  )}
                </h3>
                <span
                  aria-hidden
                  className="flex-1 border-b-2 border-dotted border-line translate-y-[-4px] hidden sm:block"
                />
                <p className="ml-auto text-right shrink-0">
                  <span className="font-display font-bold text-2xl tabular-nums">{item.price}</span>
                  {item.unit && <span className="block text-sm text-muted">{item.unit}</span>}
                </p>
              </div>
              {item.description && <p className="mt-2 text-muted max-w-xl">{item.description}</p>}
            </li>
          ))}
        </ul>
        {note && <p className="mt-5 text-sm text-muted whitespace-pre-line">{note}</p>}
        {(links || []).length > 0 && (
          <div className="mt-8">
            {(links || []).map(({ link }, i) => (
              <CMSLink key={i} {...link} appearance="ink" />
            ))}
          </div>
        )}
      </div>
    </div>
  </Section>
)

/* ---------- Um kennarann ---------- */
export const AboutBlock: React.FC<AboutProps> = ({ kicker, heading, text, media, quote }) => {
  const hasImage = media && typeof media === 'object'
  return (
    <Section tone="paper">
      <div className={cn('grid gap-12 items-center', hasImage && 'lg:grid-cols-2 lg:gap-20')}>
        {hasImage && (
          <div className="relative aspect-[4/5] max-w-md w-full overflow-hidden rounded-md bg-line">
            <Media
              fill
              resource={media}
              imgClassName="object-cover"
              size="(min-width: 1024px) 40vw, 90vw"
            />
          </div>
        )}
        <div className="max-w-xl">
          {kicker && <p className="font-semibold text-muted">{kicker}</p>}
          <h2 className="mt-1 text-4xl md:text-5xl">{heading}</h2>
          {text && <RichText data={text} enableGutter={false} className="mt-6 prose-lg" />}
          {quote?.text && (
            <figure className="mt-10 border-l-4 border-sign pl-6">
              <blockquote className="text-xl font-medium text-ink whitespace-pre-line">
                „{quote.text}“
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
export const FaqBlock: React.FC<FaqProps> = ({ heading, items }) => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
      <SectionHeading heading={heading} className="self-start" />
      <div className="border-t-4 border-ink">
        {(items || []).map((item, i) => (
          <details key={item.id || i} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg md:text-xl font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden
                className="relative mt-2 size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-ink after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-ink after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="pb-6 -mt-1 text-ink-soft max-w-2xl whitespace-pre-line">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </Section>
)

/* ---------- Gulur hvatningarborði ---------- */
export const CtaBlock: React.FC<CtaProps> = async ({ heading, text, showPhone, links }) => {
  const settings = showPhone ? await getCachedGlobal('settings', 0)() : null
  return (
    <Section tone="sign" className="py-14 md:py-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl">{heading}</h2>
          {text && <p className="mt-4 text-lg text-ink/80">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          {settings?.phone && (
            <Button asChild variant="ink" size="lg">
              <a href={phoneHref(settings.phone)}>Hringdu í {settings.phone}</a>
            </Button>
          )}
          {(links || []).map(({ link }, i) => (
            <CMSLink
              key={i}
              {...link}
              appearance={i === 0 && !settings?.phone ? 'ink' : 'outline'}
              size="lg"
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Texti ---------- */
export const TextBlock: React.FC<TextProps> = ({ content }) => (
  <Section className="py-12 md:py-16">
    <RichText data={content} enableGutter={false} className="max-w-3xl prose-lg" />
  </Section>
)

/* ---------- Mynd ---------- */
export const MediaBlock: React.FC<MediaProps> = ({ media, caption }) => (
  <Section className="py-10 md:py-14">
    <figure>
      <Media
        resource={media}
        imgClassName="w-full h-auto rounded-md"
        size="(min-width: 1216px) 1136px, 100vw"
      />
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  </Section>
)
