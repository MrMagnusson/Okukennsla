'use client'

import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

type Item = { id?: string | null; title?: string | null; text?: string | null }

/**
 * Skrefin í ökunáminu meðfram vegi. Vegurinn teiknast og lítill bíll keyrir niður hann eftir
 * því sem skrollað er; skref „kviknar“ þegar bíllinn nær því. Hreyfingin fylgir skrollinu
 * (fer til baka ef skrollað er upp) og spilar aldrei af sjálfu sér.
 */
export const StepsRoad: React.FC<{ items: Item[]; finish?: string | null }> = ({
  items,
  finish,
}) => {
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [reached, setReached] = useState(-1)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let frame = 0
    const update = () => {
      frame = 0
      if (reduce) {
        // Engin hreyfing: allur vegurinn og öll skrefin sjást strax
        setStill(true)
        setProgress(1)
        setReached(Number.MAX_SAFE_INTEGER)
        return
      }
      const rect = list.getBoundingClientRect()
      // Bíllinn er alltaf í um 60% hæð skjásins; vegurinn nær þangað.
      const anchor = window.innerHeight * 0.6
      const p = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height))
      setProgress(p)
      const at = p * rect.height
      const markers = list.querySelectorAll<HTMLElement>('[data-step]')
      let last = -1
      markers.forEach((el, i) => {
        // Miðja merkisins, mæld frá toppi listans
        const r = el.getBoundingClientRect()
        if (r.top + r.height / 2 - rect.top <= at + 1) last = i
      })
      setReached(last)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    if (reduce) return () => cancelAnimationFrame(frame)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const total = items.length + (finish ? 1 : 0)
  const done = reached >= total - 1

  return (
    <ol ref={listRef} className="relative" style={{ '--p': progress } as React.CSSProperties}>
      {/* Vegurinn: ljós slóð undir, dökkur vegur með miðlínu teiknast yfir hana */}
      <span
        aria-hidden
        className="absolute left-[10px] top-4 bottom-4 w-[13px] rounded-full bg-line"
      />
      <span
        aria-hidden
        className="absolute left-[10px] top-4 w-[13px] overflow-hidden rounded-full bg-pine-soft"
        style={{ height: 'calc((100% - 2rem) * var(--p))' }}
      >
        <span className="absolute inset-y-1 left-1/2 w-[3px] -translate-x-1/2 road-dash" />
      </span>

      {/* Bíllinn, séður ofan frá, á leið niður */}
      {!still && (
        <span
          aria-hidden
          className={cn(
            'absolute left-[6px] z-10 transition-opacity duration-300',
            progress <= 0 || done ? 'opacity-0' : 'opacity-100',
          )}
          style={{ top: 'calc(1rem + (100% - 2rem) * var(--p))', transform: 'translateY(-50%)' }}
        >
          <Car />
        </span>
      )}

      {items.map((item, i) => (
        <Step key={item.id || i} active={i <= reached} marker={String(i + 1)}>
          <h3 className="text-xl md:text-2xl">{item.title}</h3>
          {item.text && <p className="mt-2 text-muted max-w-xl">{item.text}</p>}
        </Step>
      ))}

      {finish && (
        <Step active={done} marker={<Check />} finish>
          <p className="font-display text-xl md:text-2xl font-semibold text-pine">{finish}</p>
        </Step>
      )}
    </ol>
  )
}

const Step: React.FC<{
  active: boolean
  marker: React.ReactNode
  finish?: boolean
  children: React.ReactNode
}> = ({ active, marker, finish, children }) => (
  <li className="relative pl-16 pb-10 last:pb-0">
    <span
      data-step
      aria-hidden
      className={cn(
        'absolute left-0 top-0.5 z-20 grid place-items-center size-[33px] rounded-md text-sm font-semibold font-display ring-4 ring-canvas transition-all duration-500',
        active
          ? finish
            ? 'bg-coral text-white scale-110'
            : 'bg-pine text-white'
          : 'bg-white text-muted outline outline-2 -outline-offset-2 outline-line',
      )}
    >
      {marker}
    </span>
    <div
      className={cn(
        'transition-all duration-700 ease-[cubic-bezier(0.2,0,0,1)]',
        active ? 'opacity-100 translate-x-0' : 'opacity-45 translate-x-1.5',
      )}
    >
      {children}
    </div>
  </li>
)

const Car = () => (
  <svg width="21" height="34" viewBox="0 0 21 34" fill="none">
    <rect x="1.5" y="1" width="18" height="32" rx="6" fill="var(--color-coral)" />
    <rect x="1.5" y="1" width="18" height="32" rx="6" stroke="#00301d" strokeOpacity=".25" />
    {/* Framrúða snýr niður, í akstursstefnu */}
    <path
      d="M4.5 21.5h12l-1.6 5.2a2 2 0 0 1-1.9 1.3H8a2 2 0 0 1-1.9-1.3z"
      fill="#00301d"
      fillOpacity=".75"
    />
    <path
      d="M5 9.5h11l-1 -3.6a1.6 1.6 0 0 0-1.5-1.1H7.5A1.6 1.6 0 0 0 6 5.9z"
      fill="#00301d"
      fillOpacity=".55"
    />
    <rect x="5" y="11" width="11" height="9.5" rx="2" fill="#fff" fillOpacity=".22" />
  </svg>
)

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 8.5l3.2 3L13 4.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)
