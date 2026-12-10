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
        <CMSLink key={i} {...link} appearance={i === 0 ? 'default' : 'outlineLight'} size="lg" />
      ))}
    </div>
  )

  if (type === 'simple') {
    return (
      <section className="bg-ink text-white">
        <div className="container pt-14 pb-16 md:pt-20 md:pb-20">
          <h1 className="text-white text-[2.6rem] md:text-6xl whitespace-pre-line max-w-3xl">
            {heading}
          </h1>
          {intro && <p className="mt-5 text-lg md:text-xl text-white/75 max-w-2xl">{intro}</p>}
          {buttons}
        </div>
        <div aria-hidden className="h-1 road-dash-x" />
      </section>
    )
  }

  const hasImage = media && typeof media === 'object'

  return (
    <section className="bg-ink text-white relative overflow-hidden">
      <div className="lg:grid lg:grid-cols-2 lg:min-h-[38rem]">
        <div className="px-5 md:px-10 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-76rem)/2+2.5rem))] flex flex-col justify-center pt-14 pb-14 lg:py-24">
          <h1 className="text-white text-[2.75rem] leading-[1] sm:text-6xl xl:text-7xl whitespace-pre-line">
            {heading}
          </h1>
          {intro && <p className="mt-6 text-lg md:text-xl text-white/75 max-w-xl">{intro}</p>}
          {buttons}
        </div>
        {hasImage ? (
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto">
            <Media
              fill
              priority
              resource={media}
              size="(min-width: 1024px) 50vw, 100vw"
              imgClassName="object-cover"
            />
            <div aria-hidden className="absolute inset-y-0 left-0 w-1 road-dash hidden lg:block" />
          </div>
        ) : (
          <div aria-hidden className="hidden lg:flex items-stretch justify-center">
            <div className="w-1.5 road-dash" />
          </div>
        )}
      </div>
    </section>
  )
}
