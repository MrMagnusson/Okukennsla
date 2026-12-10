import { cn } from '@/utilities/ui'
import React from 'react'

type Props = {
  children: React.ReactNode
  tone?: 'white' | 'paper' | 'ink' | 'sign'
  className?: string
  id?: string
}

const tones = {
  white: 'bg-white',
  paper: 'bg-paper',
  ink: 'bg-ink text-white',
  sign: 'bg-sign text-ink',
}

export const Section: React.FC<Props> = ({ children, tone = 'white', className, id }) => (
  <section id={id} className={cn(tones[tone], 'py-16 md:py-24', className)}>
    <div className="container">{children}</div>
  </section>
)

export const SectionHeading: React.FC<{
  heading?: string | null
  intro?: string | null
  className?: string
}> = ({ heading, intro, className }) =>
  heading || intro ? (
    <div className={cn('max-w-2xl', className)}>
      {heading && <h2 className="text-4xl md:text-5xl">{heading}</h2>}
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  ) : null
