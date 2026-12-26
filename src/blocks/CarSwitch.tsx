'use client'

import React, { useId, useState } from 'react'

import { cn } from '@/utilities/ui'

type Car = {
  key: string
  label: string
  /** Mynd með gegnsæjum bakgrunni: bíllinn stendur á ljósgræna fletinum. */
  cutout: boolean
  image: React.ReactNode
  body: React.ReactNode
}

/**
 * Hnappar sem skipta á milli kennslubílanna. Bíllinn sem er valinn dofnar inn og rennur stutt
 * til hægri um leið og hinn dofnar út. Engin hreyfing er fyrr en skipt er um bíl.
 */
export const CarSwitch: React.FC<{ cars: Car[] }> = ({ cars }) => {
  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const id = useId()
  const many = cars.length > 1

  const select = (next: number) => {
    if (next === active) return
    setLeaving(active)
    setActive(next)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + cars.length) % cars.length
    select(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
      {/* Allir bílarnir deila sama fleti svo ekkert hoppi til þegar skipt er */}
      <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-[#dbe7dc]">
        {cars.map((car, i) => (
          <div
            key={car.key}
            aria-hidden={i !== active}
            className={cn(
              'absolute inset-0',
              car.cutout && 'flex items-end px-[6%] pb-[14%]',
              i !== active && 'pointer-events-none opacity-0',
              i === active && leaving !== null && 'car-in',
              i === leaving && i !== active && 'car-out',
            )}
          >
            {car.image ?? <NoImage />}
          </div>
        ))}
      </div>

      <div className="max-w-xl">
        {many && (
          <div
            role="tablist"
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            className="inline-flex rounded-full bg-white p-1 shadow-soft ring-1 ring-line/70"
          >
            {cars.map((car, i) => (
              <button
                key={car.key}
                id={`${id}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                className={cn(
                  'rounded-full px-5 py-2 text-[0.95rem] font-semibold transition-colors',
                  i === active ? 'bg-pine text-white' : 'text-ink-soft hover:text-pine',
                )}
              >
                {car.label}
              </button>
            ))}
          </div>
        )}
        {cars.map((car, i) => (
          <div
            key={car.key}
            id={`${id}-panel-${i}`}
            role={many ? 'tabpanel' : undefined}
            aria-labelledby={many ? `${id}-tab-${i}` : undefined}
            hidden={i !== active}
            className={cn(
              many && 'mt-7',
              'animate-[rise_0.6s_cubic-bezier(0.2,0,0,1)_both] motion-reduce:animate-none',
            )}
          >
            {car.body}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Ef engin mynd er komin af bílnum: einföld teikning í staðinn. */
const NoImage = () => (
  <div className="grid size-full place-items-center bg-sage">
    <svg aria-hidden width="140" height="70" viewBox="0 0 140 70" fill="none">
      <path
        d="M14 50h112M22 50l8-18c2-5 6-8 12-8h50c6 0 11 3 14 8l12 18"
        stroke="var(--color-pine)"
        strokeOpacity=".3"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="40"
        cy="52"
        r="9"
        fill="var(--color-sage)"
        stroke="var(--color-pine)"
        strokeOpacity=".3"
        strokeWidth="4"
      />
      <circle
        cx="102"
        cy="52"
        r="9"
        fill="var(--color-sage)"
        stroke="var(--color-pine)"
        strokeOpacity=".3"
        strokeWidth="4"
      />
    </svg>
  </div>
)
