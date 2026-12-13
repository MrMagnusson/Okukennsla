import { cn } from '@/utilities/ui'
import React from 'react'

type Props = {
  children: React.ReactNode
  tone?: 'canvas' | 'white' | 'sage' | 'pine'
  className?: string
  id?: string
}

const tones = {
  canvas: 'bg-canvas',
  white: 'bg-white',
  sage: 'bg-sage',
  pine: 'bg-pine text-white',
}

export const Section: React.FC<Props> = ({ children, tone = 'canvas', className, id }) => (
  <section id={id} className={cn(tones[tone], 'py-16 md:py-24', className)}>
    <div className="container" data-reveal>
      {children}
    </div>
  </section>
)

export const SectionHeading: React.FC<{
  heading?: string | null
  intro?: string | null
  className?: string
}> = ({ heading, intro, className }) =>
  heading || intro ? (
    <div className={cn('max-w-2xl', className)}>
      {heading && <h2 className="text-3xl md:text-[2.5rem]">{heading}</h2>}
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  ) : null
