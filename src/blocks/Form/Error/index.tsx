'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'

import { useT } from '@/i18n/client'

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  const t = useT()
  return (
    <div className="mt-1.5 text-destructive text-sm">
      {(errors[name]?.message as string) || t.formRequired}
    </div>
  )
}
