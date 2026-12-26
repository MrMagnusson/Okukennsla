'use client'

import React, { useId, useState } from 'react'

import type { Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { formatPrice } from '@/utilities/seo'

type Item = { name: string; price: number }

type Props = {
  heading: string
  locale: Locale
  min: number
  max: number
  lesson: Item
  /** Liðir sem eru greiddir einu sinni og hafa verð. */
  once: Item[]
  /** Liðir sem vantar verð á; taldir upp svo samtalan virðist ekki vera endanleg. */
  missing: string[]
  /** Gilda um alla ökutímana þegar fjöldinn nær þrepinu. */
  volumeDiscounts: { fromLessons: number; percent: number }[]
  prepayPercent: number
  prepayTerms?: string | null
  /** Leggja afslættina saman; annars gildir sá hærri. */
  combineDiscounts: boolean
  children?: React.ReactNode
}

/** Reiknivél fyrir heildarkostnað: bíll á vegi er sleðinn sem velur fjölda ökutíma. */
export const PriceCalculator: React.FC<Props> = ({
  heading,
  locale,
  min,
  max,
  lesson,
  once,
  missing,
  volumeDiscounts,
  prepayPercent,
  prepayTerms,
  combineDiscounts,
  children,
}) => {
  const [lessons, setLessons] = useState(min)
  const [prepay, setPrepay] = useState(false)
  const id = useId()
  const t = getDictionary(locale)
  const kr = (amount: number) => `${formatPrice(String(amount), locale)} kr.`

  const volumePercent = Math.max(
    0,
    ...volumeDiscounts.filter((d) => lessons >= d.fromLessons).map((d) => d.percent),
  )
  const paidPercent = prepay ? prepayPercent : 0
  const percent = Math.min(
    100,
    combineDiscounts ? volumePercent + paidPercent : Math.max(volumePercent, paidPercent),
  )
  const lessonsPrice = lessons * lesson.price
  const discount = Math.round((lessonsPrice * percent) / 100)
  const total = lessonsPrice - discount + once.reduce((sum, item) => sum + item.price, 0)
  const number = (value: number) => String(value).replace('.', locale === 'is' ? ',' : '.')
  const rows = [
    { name: `${lesson.name} × ${lessons}`, value: kr(lessonsPrice) },
    ...(discount > 0
      ? [{ name: `${t.calcDiscount} ${number(percent)}%`, value: `−${kr(discount)}` }]
      : []),
    ...once.map((item) => ({ name: item.name, value: kr(item.price) })),
  ]

  return (
    <div className="rounded-lg bg-pine-deep p-6 text-white md:p-8">
      <h3 className="text-2xl text-white">{heading}</h3>

      <div className="mt-6 flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-white/80">
          {t.calcLessons}
        </label>
        <div className="flex items-center gap-2">
          <StepButton
            label={t.calcFewer}
            disabled={lessons <= min}
            onClick={() => setLessons((n) => Math.max(min, n - 1))}
          >
            −
          </StepButton>
          <span
            aria-hidden
            className="w-12 text-center font-display text-3xl font-semibold tabular-nums"
          >
            {lessons}
          </span>
          <StepButton
            label={t.calcMore}
            disabled={lessons >= max}
            onClick={() => setLessons((n) => Math.min(max, n + 1))}
          >
            +
          </StepButton>
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={lessons}
        onChange={(e) => setLessons(Number(e.target.value))}
        className="road-range mt-4"
      />
      <div aria-hidden className="mt-1 flex justify-between text-sm text-white/70 tabular-nums">
        <span>{min}</span>
        <span>{max}</span>
      </div>

      {volumeDiscounts.length > 0 && (
        <ul className="mt-4 text-sm text-white/80">
          {[...volumeDiscounts]
            .sort((a, b) => a.fromLessons - b.fromLessons)
            .map((d) => (
              <li key={d.fromLessons}>
                {t.calcTier
                  .replace('{percent}', number(d.percent))
                  .replace('{count}', String(d.fromLessons))}
              </li>
            ))}
        </ul>
      )}

      {prepayPercent > 0 && (
        <div className="mt-4">
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={prepay}
              onChange={(e) => setPrepay(e.target.checked)}
              className="size-5 shrink-0 accent-coral"
            />
            <span>
              {t.calcPrepay} (−{number(prepayPercent)}%)
            </span>
          </label>
          {prepay && prepayTerms && (
            <p className="mt-1 text-sm text-white/75 whitespace-pre-line">{prepayTerms}</p>
          )}
        </div>
      )}

      <dl className="mt-6 space-y-2 border-t border-white/15 pt-5">
        {rows.map((row) => (
          <div key={row.name} className="flex justify-between gap-4 text-white/80">
            <dt>{row.name}</dt>
            <dd className="shrink-0 tabular-nums">{row.value}</dd>
          </div>
        ))}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-3">
          <dt className="font-semibold">{t.calcTotal}</dt>
          <dd className="font-display text-3xl font-semibold tabular-nums md:text-4xl">
            <output htmlFor={id}>{kr(total)}</output>
          </dd>
        </div>
      </dl>
      {missing.length > 0 && (
        <p className="mt-3 text-sm text-white/75">
          {t.calcMissing}: {missing.join(', ')}.
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}

const StepButton: React.FC<{
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}> = ({ label, children, ...props }) => (
  <button
    type="button"
    aria-label={label}
    className="grid size-11 place-items-center rounded-md border border-white/30 text-xl transition-colors hover:bg-white/10 disabled:opacity-35"
    {...props}
  >
    {children}
  </button>
)
