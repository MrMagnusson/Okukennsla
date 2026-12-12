import { cn } from '@/utilities/ui'
import * as React from 'react'

export const fieldClass =
  'w-full rounded-md border border-line bg-white px-3.5 text-base text-ink placeholder:text-muted/60 transition-colors hover:border-pine/40 focus-visible:border-pine focus-visible:ring-3 focus-visible:ring-pine/15 focus-visible:outline-none aria-invalid:border-destructive disabled:opacity-50'

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  type,
  ...props
}) => <input className={cn(fieldClass, 'h-12', className)} type={type} {...props} />

export { Input }
