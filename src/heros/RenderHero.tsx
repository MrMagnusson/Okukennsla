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
      <section className="bg-canvas border-b border-line/70">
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

  const hasImage = media && typeof media === 'object'

  return (
    <section className="relative isolate overflow-hidden bg-pine text-white">
      {/* Hlykkjóttur vegur neðst; hann „leggst“ einu sinni þegar síðan opnast og er svo kyrr */}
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
              d="M-80 250 C 220 250, 380 90, 700 120 S 1120 250, 1520 60"
              pathLength={1}
              stroke="white"
              strokeWidth="120"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <g mask="url(#vegur-birtist)">
          <path d="M-80 250 C 220 250, 380 90, 700 120 S 1120 250, 1520 60" stroke="#003a23" strokeWidth="92" strokeLinecap="round" />
          <path d="M-80 250 C 220 250, 380 90, 700 120 S 1120 250, 1520 60" stroke="#1b5e3f" strokeWidth="80" strokeLinecap="round" />
          <path
            d="M-80 250 C 220 250, 380 90, 700 120 S 1120 250, 1520 60"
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

      <div className="container grid gap-10 pt-12 pb-40 md:pt-20 md:pb-56 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:pb-48">
        <div>
          <h1 className="hero-rise text-white text-[2.6rem] leading-[1.05] sm:text-[3.5rem] xl:text-[4.5rem] whitespace-pre-line">
            {heading}
          </h1>
          {intro && (
            <p
              className="hero-rise mt-6 text-lg md:text-xl text-white/75 max-w-xl"
              style={{ animationDelay: '120ms' }}
            >
              {intro}
            </p>
          )}
          {(links || []).length > 0 && (
            <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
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
        </div>
        {hasImage && (
          <div className="hero-reveal relative">
            <div className="relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-lg bg-pine-soft shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-white/10">
              <Media
                fill
                priority
                resource={media}
                size="(min-width: 1024px) 45vw, 100vw"
                imgClassName="object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
