'use client'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'
import { localizePath } from '@/i18n/config'
import { useLocale, useT } from '@/i18n/client'

export default function NotFound() {
  const locale = useLocale()
  const t = useT()
  return (
    <div className="container py-28 max-w-2xl">
      <p className="font-display font-semibold text-clay text-xl">404</p>
      <h1 className="mt-2 text-5xl">{t.notFoundTitle}</h1>
      <p className="mt-4 text-lg text-muted">{t.notFoundText}</p>
      <Button asChild className="mt-8" variant="default">
        <Link href={localizePath('/', locale)}>{t.backHome}</Link>
      </Button>
    </div>
  )
}
