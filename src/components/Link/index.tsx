import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page } from '@/payload-types'
import { localizePath } from '@/i18n/config'
import { getLocale } from '@/i18n/server'

export type CMSLinkData = {
  type?: 'custom' | 'reference' | null
  newTab?: boolean | null
  reference?: { relationTo: 'pages'; value: Page | string | number } | null
  url?: string | null
  label?: string | null
}

type CMSLinkProps = CMSLinkData & {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  size?: ButtonProps['size']
}

const rawHref = ({ type, reference, url }: CMSLinkData): string | null => {
  if (type === 'reference') {
    if (reference && typeof reference.value === 'object' && reference.value.slug) {
      return reference.value.slug === 'home' ? '/' : `/${reference.value.slug}`
    }
    return null
  }
  return url || null
}

/** Slóð tengils, á tungumáli síðunnar sem verið er að skoða (/en/… á ensku). */
export const getLinkHref = (link: CMSLinkData): string | null => {
  const href = rawHref(link)
  return href ? localizePath(href, getLocale()) : null
}

export const CMSLink: React.FC<CMSLinkProps> = (props) => {
  const { appearance = 'inline', children, className, label, newTab, size } = props
  const href = getLinkHref(props)
  if (!href) return null

  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}
  const content = (
    <>
      {label}
      {children}
    </>
  )

  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href} {...newTabProps}>
        {content}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link href={href} {...newTabProps}>
        {content}
      </Link>
    </Button>
  )
}
