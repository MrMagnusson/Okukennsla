'use client'

import * as React from 'react'
import { useFormContext } from 'react-hook-form'

export const Error = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext()
  return (
    <div className="mt-1.5 text-destructive text-sm">
      {(errors[name]?.message as string) || 'Þennan reit þarf að fylla út'}
    </div>
  )
}
