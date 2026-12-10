import { cn } from '@/utilities/ui'
import * as React from 'react'

import { fieldClass } from './input'

const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className,
  ...props
}) => <textarea className={cn(fieldClass, 'py-3 min-h-32', className)} {...props} />

export { Textarea }
