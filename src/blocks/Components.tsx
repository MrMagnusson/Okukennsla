import React from 'react'

import type {
  AboutBlock as AboutProps,
  CarsBlock as CarsProps,
  CtaBlock as CtaProps,
  FaqBlock as FaqProps,
  FeatureBlock as FeatureProps,
  MediaBlock as MediaProps,
  OptionsBlock as OptionsProps,
  PriceListBlock as PriceListProps,
  StepsBlock as StepsProps,
  TestimonialsBlock as TestimonialsProps,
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
import { CarSwitch } from './CarSwitch'
import { PriceCalculator } from './PriceCalculator'
import { StepsRoad } from './StepsRoad'

const card = 'bg-white rounded-lg border border-line/70 shadow-soft'
const kickerClass = 'text-sm font-semibold text-clay'

/* ---------- Skref: vegur sem teiknast og bíll sem keyrir niður hann þegar skrollað er ---------- */
export const StepsBlock: React.FC<StepsProps> = ({ heading, intro, items, finish }) => (
  <Section>
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <SectionHeading heading={heading} intro={intro} className="lg:sticky lg:top-28 self-start" />
      <StepsRoad items={items || []} finish={finish} />
    </div>
  </Section>
)

/* ---------- Valkostir hlið við hlið ---------- */
export const OptionsBlock: React.FC<OptionsProps> = ({ heading, items }) => (
  <Section tone="stone">
    <SectionHeading heading={heading} className="mb-10" />
    <div
      className={cn('grid gap-6', (items || []).length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}
    >
      {(items || []).map((item, i) => (
        <div key={item.id || i} className={cn(card, 'p-7 md:p-9 flex flex-col')}>
          <div className="flex items-start justify-between gap-6">
            <div>
              {item.kicker && <p className={kickerClass}>{item.kicker}</p>}
              <h3 className="mt-2 text-2xl md:text-[1.75rem]">{item.title}</h3>
            </div>
            {item.icon === 'manual' && <GearShift />}
            {item.icon === 'automatic' && <AutoShift />}
          </div>
          {item.text && <p className="mt-4 text-ink-soft whitespace-pre-line">{item.text}</p>}
          {item.fit && (
            <p className="mt-5 rounded-md bg-sage px-4 py-3 text-ink-soft">
              <span className="font-semibold text-pine">{getT().goodFitIf}</span> {item.fit}
            </p>
          )}
          {item.enableLink && item.link && (
            <CMSLink
              {...item.link}
              appearance="link"
              size="clear"
              className="mt-auto pt-6 self-start text-base"
            />
          )}
        </div>
      ))}
    </div>
  </Section>
)

/** H-mynstur beinskiptingar: gírstöngin í þriðja gír. */
const GearShift = () => (
  <svg aria-hidden width="64" height="64" viewBox="0 0 64 64" fill="none" className="shrink-0">
    <rect width="64" height="64" rx="12" fill="var(--color-sage)" />
    <path
      d="M18 16v32M32 16v32M46 16v32M18 32h28"
      stroke="var(--color-pine)"
      strokeOpacity=".35"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {[18, 32, 46].flatMap((x) =>
      [16, 48].map((y) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="var(--color-pine)" fillOpacity=".35" />
      )),
    )}
    <path d="M32 32V16" stroke="var(--color-pine)" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="16" r="6" fill="var(--color-coral)" />
  </svg>
)

/** Sjálfskipting: P R N D, í akstursstöðu. */
const AutoShift = () => (
  <svg aria-hidden width="64" height="64" viewBox="0 0 64 64" fill="none" className="shrink-0">
    <rect width="64" height="64" rx="12" fill="var(--color-sage)" />
    {['P', 'R', 'N', 'D'].map((l, i) => (
      <text
        key={l}
        x="24"
        y={17 + i * 11}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="var(--font-sora), sans-serif"
        fontSize="10"
        fontWeight="700"
        fill={l === 'D' ? 'var(--color-clay)' : 'var(--color-pine)'}
        fillOpacity={l === 'D' ? 1 : 0.4}
      >
        {l}
      </text>
    ))}
    <rect x="36" y="11" width="4" height="40" rx="2" fill="var(--color-pine)" fillOpacity=".15" />
    <rect x="33" y="44" width="10" height="7" rx="3.5" fill="var(--color-coral)" />
  </svg>
)

/* ---------- Verðskrá: einföld verðtafla ---------- */
export const PriceListBlock: React.FC<PriceListProps> = ({
  heading,
  intro,
  items,
  note,
  links,
  showCalculator,
  calculator,
}) => {
  const priced = (items || []).filter((item) => parsePrice(item.price) !== undefined)
  const lesson = priced.find((item) => item.calculatorRole === 'perLesson')
  const once = (items || []).filter((item) => (item.calculatorRole ?? 'once') === 'once')
  const withCalculator = Boolean(showCalculator && lesson)
  const min = Math.max(1, calculator?.minLessons ?? 15)
  const button = (links || []).map(({ link }, i) => (
    <CMSLink
      key={i}
      {...link}
      appearance={withCalculator ? 'accent' : 'default'}
      className={withCalculator ? 'w-full' : undefined}
    />
  ))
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
      {withCalculator && <SectionHeading heading={heading} intro={intro} className="mb-10" />}
      <div
        className={cn(
          'grid gap-10',
          withCalculator
            ? 'lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12'
            : 'lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20',
        )}
      >
        {withCalculator && lesson ? (
          <div className="self-start lg:order-last">
            <PriceCalculator
              heading={calculator?.heading || getT().calcHeading}
              locale={getLocale()}
              min={min}
              max={Math.max(min, calculator?.maxLessons ?? 30)}
              lesson={{ name: lesson.name || '', price: parsePrice(lesson.price)! }}
              volumeDiscounts={(calculator?.volumeDiscounts || [])
                .filter((tier) => tier.fromLessons && tier.percent)
                .map(({ fromLessons, percent }) => ({ fromLessons, percent }))}
              prepayPercent={calculator?.prepayPercent || 0}
              prepayTerms={calculator?.prepayTerms}
              combineDiscounts={Boolean(calculator?.combineDiscounts)}
              once={once.flatMap((item) => {
                const price = parsePrice(item.price)
                return price === undefined ? [] : [{ name: item.name || '', price }]
              })}
              missing={once
                .filter((item) => parsePrice(item.price) === undefined)
                .map((item) => item.name || '')}
            >
              {button}
            </PriceCalculator>
          </div>
        ) : (
          <SectionHeading heading={heading} intro={intro} className="self-start" />
        )}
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
                    <span
                      className={
                        item.price === getT().priceMissing
                          ? 'text-muted'
                          : 'font-display font-semibold text-lg md:text-xl text-pine tabular-nums'
                      }
                    >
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
          {!withCalculator && button.length > 0 && <div className="mt-8">{button}</div>}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Um kennarann: stór mynd, texti og nokkrar staðreyndir ---------- */
export const AboutBlock: React.FC<AboutProps> = ({ kicker, heading, text, media, facts }) => {
  const hasImage = media && typeof media === 'object'
  const titles = (
    <div>
      {kicker && <p className={kickerClass}>{kicker}</p>}
      <h2 className="mt-1 text-3xl md:text-[2.5rem]">{heading}</h2>
    </div>
  )
  return (
    <Section tone="stone">
      <div
        className={cn(
          'grid gap-10 lg:gap-20',
          hasImage ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center' : '',
        )}
      >
        {hasImage ? (
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sage shadow-[0_30px_60px_-30px_rgb(0_48_29/0.45)]">
              <Media
                fill
                resource={media}
                imgClassName="object-cover"
                size="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            {/* Lítill vegarbútur sem skraut við hornið */}
            <span
              aria-hidden
              className="absolute -bottom-3 left-8 right-8 h-[6px] rounded-full road-dash-x opacity-80"
            />
          </div>
        ) : null}
        <div className="max-w-2xl">
          {titles}
          {text && <RichText data={text} enableGutter={false} className="mt-6 prose-lg" />}
          {(facts || []).length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line/70 pt-8 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
              {(facts || []).map((f, i) => (
                <div key={f.id || i}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-display text-2xl md:text-3xl font-semibold text-pine">
                    {f.value}
                  </dd>
                  <dd className="mt-1 text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Umsagnir nemenda ---------- */
export const TestimonialsBlock: React.FC<TestimonialsProps> = ({ heading, items }) => {
  const t = getT()
  const list = (items || []).filter((item) => item.text)
  if (!list.length) return null
  return (
    <Section tone="stone">
      <SectionHeading heading={heading} className="mb-10" />
      <div
        className={cn(
          'grid gap-6',
          list.length === 1
            ? 'max-w-2xl'
            : list.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {list.map((item, i) => (
          <figure key={item.id || i} className={cn(card, 'flex flex-col p-7')}>
            <span aria-hidden className="font-display text-5xl leading-none text-coral">
              {t.quoteOpen}
            </span>
            <blockquote className="mt-2 text-lg text-ink whitespace-pre-line">
              {item.text}
            </blockquote>
            {(item.author || item.detail) && (
              <figcaption className="mt-auto pt-6">
                {item.author && <span className="block font-semibold">{item.author}</span>}
                {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Kennslubílarnir: hnappar skipta á milli bíla ---------- */
export const CarsBlock: React.FC<CarsProps> = ({ kicker, heading, intro, cars }) => {
  const list = (cars || []).filter((car) => car.name)
  if (!list.length) return null
  return (
    <Section>
      <div className="mb-10 max-w-2xl">
        {kicker && <p className={kickerClass}>{kicker}</p>}
        {heading && <h2 className="mt-1 text-3xl md:text-[2.5rem]">{heading}</h2>}
        {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
      </div>
      <CarSwitch
        cars={list.map((car, i) => ({
          key: car.id || String(i),
          label: car.label || car.name || '',
          cutout: Boolean(car.cutout),
          image:
            car.media && typeof car.media === 'object' ? (
              <>
                {car.cutout ? (
                  <Media
                    resource={car.media}
                    pictureClassName="block w-full"
                    imgClassName="h-auto w-full drop-shadow-[0_16px_12px_rgb(0_48_29/0.22)]"
                    size="(min-width: 1024px) 55vw, 100vw"
                  />
                ) : (
                  <Media
                    fill
                    resource={car.media}
                    imgClassName="object-cover"
                    size="(min-width: 1024px) 50vw, 100vw"
                  />
                )}
                {car.media.credit && (
                  <small
                    className={
                      car.cutout
                        ? 'absolute right-3 bottom-2 text-[0.68rem] leading-tight text-ink-soft'
                        : 'absolute right-2 bottom-2 rounded bg-black/45 px-1.5 py-0.5 text-[0.68rem] leading-tight text-white/85'
                    }
                  >
                    {car.media.credit}
                  </small>
                )}
              </>
            ) : null,
          body: (
            <>
              <h3 className="text-2xl md:text-[2rem]">{car.name}</h3>
              {car.text && (
                <p className="mt-4 text-lg text-ink-soft whitespace-pre-line">{car.text}</p>
              )}
              {(car.points || []).length > 0 && (
                <ul className="mt-6 space-y-3">
                  {(car.points || []).map((p, j) => (
                    <li key={p.id || j} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-2 block size-2 shrink-0 rotate-45 rounded-[2px] bg-coral"
                      />
                      {p.text}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ),
        }))}
      />
    </Section>
  )
}

/* ---------- Mynd og texti (t.d. kennslubíllinn) ---------- */
export const FeatureBlock: React.FC<FeatureProps> = ({
  kicker,
  heading,
  text,
  points,
  media,
  imageSide,
}) => {
  const hasImage = media && typeof media === 'object'
  return (
    <Section tone="stone">
      <div className={cn('grid gap-10 lg:gap-20 lg:items-center', hasImage && 'lg:grid-cols-2')}>
        {hasImage && (
          <div
            className={cn('relative', imageSide === 'left' ? 'lg:order-first' : 'lg:order-last')}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sage shadow-[0_30px_60px_-30px_rgb(0_48_29/0.45)]">
              <Media
                fill
                resource={media}
                imgClassName="object-cover"
                size="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        )}
        <div className="max-w-xl">
          {kicker && <p className={kickerClass}>{kicker}</p>}
          <h2 className="mt-1 text-3xl md:text-[2.5rem]">{heading}</h2>
          {text && <p className="mt-5 text-lg text-ink-soft whitespace-pre-line">{text}</p>}
          {(points || []).length > 0 && (
            <ul className="mt-7 space-y-3">
              {(points || []).map((p, i) => (
                <li key={p.id || i} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-2 block size-2 shrink-0 rotate-45 rounded-[2px] bg-coral"
                  />
                  {p.text}
                </li>
              ))}
            </ul>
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
    <Section tone="pine" className="py-14 md:py-16">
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
