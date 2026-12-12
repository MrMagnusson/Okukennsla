'use client'
import React from 'react'

import { useT } from '@/i18n/client'

/** Stjarna við skyldureit; skjálesarar lesa „(nauðsynlegt)“ / „(required)“. */
export const RequiredMark = () => {
  const t = useT()
  return (
    <>
      * <span className="sr-only">({t.formRequiredMark})</span>
    </>
  )
}

export const ChoosePlaceholder = () => <>{useT().formChoose}</>
