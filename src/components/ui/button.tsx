import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import { type VariantProps, cva } from 'class-variance-authority'
import * as React from 'react'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:size-[1.1em]',
  {
    variants: {
      variant: {
        default: 'bg-pine text-white hover:bg-pine-soft shadow-soft',
        ink: 'bg-pine text-white hover:bg-pine-soft',
        light: 'bg-white text-pine hover:bg-sage',
        accent: 'bg-coral text-pine-deep hover:bg-[#e98d75] shadow-[0_10px_30px_-10px_rgb(224_122_95/0.6)]',
        outline: 'border border-line bg-white text-ink hover:border-pine/50 hover:bg-sage',
        outlineLight: 'border border-white/40 text-white bg-transparent hover:bg-white/10',
        link: 'text-pine underline decoration-coral decoration-2 underline-offset-4 hover:decoration-pine',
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
