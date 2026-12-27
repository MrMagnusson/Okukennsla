'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'

import { useT } from '@/i18n/client'

import { errorId } from '../aria'

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  const t = useT()
  // „pattern“ þýðir að reiturinn var fylltur út en netfangið er ekki rétt skrifað.
  const fallback = errors[name]?.type === 'pattern' ? t.formEmailInvalid : t.formRequired
  return (
    <div id={errorId(name)} className="mt-1.5 text-destructive text-sm">
      {(errors[name]?.message as string) || fallback}
    </div>
  )
}
