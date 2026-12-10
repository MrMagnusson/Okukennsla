import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:size-[1.1em]',
  {
    variants: {
      variant: {
        default: 'bg-sign text-ink hover:bg-sign-dark',
        ink: 'bg-ink text-white hover:bg-ink-soft',
        outline: 'border-2 border-current bg-transparent hover:bg-ink/5',
        outlineLight: 'border-2 border-white/60 text-white bg-transparent hover:border-white',
        link: 'underline decoration-sign decoration-2 underline-offset-4 hover:decoration-ink',
      },
      size: {
        clear: '',
        default: 'h-12 px-6 text-base',
        sm: 'h-10 px-4 text-sm',
        lg: 'h-14 px-8 text-lg',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button: React.FC<ButtonProps> = ({ asChild = false, className, size, variant, ...props }) => {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
