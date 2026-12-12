import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container py-28 max-w-2xl">
      <p className="font-display font-semibold text-clay text-xl">404</p>
      <h1 className="mt-2 text-5xl">Þessi leið er lokuð</h1>
      <p className="mt-4 text-lg text-muted">
        Síðan sem þú leitaðir að finnst ekki. Kannski var hún færð eða henni eytt.
      </p>
      <Button asChild className="mt-8" variant="default">
        <Link href="/">Aftur á forsíðu</Link>
      </Button>
    </div>
  )
}
