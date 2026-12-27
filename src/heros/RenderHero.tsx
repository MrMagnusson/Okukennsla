import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const RenderHero: React.FC<Page['hero']> = (hero) => {
  if (!hero || hero.type === 'none' || !hero.heading) return null
  const { type, heading, intro, links, media } = hero

  const buttons = (links || []).length > 0 && (
    <div className="mt-8 flex flex-wrap gap-3">
      {(links || []).map(({ link }, i) => (
        <CMSLink key={i} {...link} appearance={i === 0 ? 'default' : 'outline'} size="lg" />
      ))}
    </div>
  )

  if (type === 'simple') {
    return (
      <section data-hero="simple" className="bg-canvas border-b border-line/70">
        <div className="container pt-12 pb-14 md:pt-20 md:pb-20">
          <h1 className="text-[2.25rem] md:text-[3.25rem] whitespace-pre-line max-w-3xl">
            {heading}
          </h1>
          {intro && <p className="mt-5 text-lg md:text-xl text-muted max-w-2xl">{intro}</p>}
          {buttons}
        </div>
      </section>
    )
  }

  const hasImage = Boolean(media && typeof media === 'object')
  const highlights = (hero.highlights || []).filter((h) => h.text)

  return (
    <section className="relative isolate overflow-hidden bg-pine-deep text-white">
      {hasImage ? (
        <>
          {/* Myndin fyllir svæðið. Áherslupunktur myndarinnar (stilltur í vefstjórninni) ræður
              hvaða hluti hennar sést, svo hvaða mynd sem er virkar: landslag, bíll eða andlit. */}
          <div className="hero-reveal relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:left-[38%] lg:h-auto">
            <Media
              fill
              priority
              resource={media}
              size="(min-width: 1024px) 62vw, 100vw"
              imgClassName="object-cover"
            />
            {/* Mjúk skil yfir í græna flötinn: niður á við í síma, til vinstri í tölvu */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-pine-deep lg:bg-gradient-to-r lg:from-pine-deep lg:from-0% lg:via-pine-deep/40 lg:via-30% lg:to-transparent lg:to-70%"
            />
          </div>
        </>
      ) : (
        <Road />
      )}

      <div
        className={
          hasImage
            ? 'container relative -mt-10 pb-14 sm:-mt-16 lg:mt-0 lg:flex lg:min-h-[36rem] lg:items-center lg:py-24 xl:min-h-[40rem]'
            : 'container pt-12 pb-40 md:pt-20 md:pb-56 lg:pb-48'
        }
      >
        <div className="max-w-xl">
          <h1 className="hero-rise text-white text-[2.6rem] leading-[1.05] sm:text-[3.5rem] xl:text-[4.25rem] whitespace-pre-line">
            {heading}
          </h1>
          {intro && (
            <p
              className="hero-rise mt-6 text-lg md:text-xl text-white/80"
              style={{ animationDelay: '120ms' }}
            >
              {intro}
            </p>
          )}
          {(links || []).length > 0 && (
            <div
              className="hero-rise mt-9 flex flex-wrap gap-3"
              style={{ animationDelay: '240ms' }}
            >
              {(links || []).map(({ link }, i) => (
                <CMSLink
                  key={i}
                  {...link}
                  appearance={i === 0 ? 'accent' : 'outlineLight'}
                  size="lg"
                />
              ))}
            </div>
          )}
          {highlights.length > 0 && (
            <ul
              className="hero-rise mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.95rem] text-white/85"
              style={{ animationDelay: '360ms' }}
            >
              {highlights.map((h, i) => (
                <li key={h.id || i} className="flex items-center gap-2.5">
                  <span aria-hidden className="block size-2 rotate-45 rounded-[2px] bg-coral" />
                  {h.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

/** Hlykkjóttur vegur neðst þegar engin mynd er; hann „leggst“ einu sinni og er svo kyrr. */
const ROAD = 'M-80 250 C 220 250, 380 90, 700 120 S 1120 250, 1520 60'
const Road = () => (
  <>
    <svg
      aria-hidden
      className="absolute inset-x-0 bottom-0 -z-10 h-[150px] w-full md:h-[230px]"
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      <defs>
        <mask id="vegur-birtist" maskUnits="userSpaceOnUse">
          <path
            className="road-reveal"
            d={ROAD}
            pathLength={1}
            stroke="white"
            strokeWidth="120"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <g mask="url(#vegur-birtist)">
        <path d={ROAD} stroke="#003a23" strokeWidth="92" strokeLinecap="round" />
        <path d={ROAD} stroke="#1b5e3f" strokeWidth="80" strokeLinecap="round" />
        <path
          d={ROAD}
          stroke="var(--color-coral)"
          strokeWidth="4"
          strokeDasharray="30 20"
          strokeLinecap="round"
        />
      </g>
    </svg>
    <div
      aria-hidden
      className="absolute -top-40 -left-40 -z-20 size-[36rem] rounded-full bg-mint/10 blur-3xl"
    />
  </>
)
