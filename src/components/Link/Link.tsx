import { buttonVariants } from '@/components/Button/Button'
import { cn } from '@/lib/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import { Link as NextIntlLink } from 'navigation'
import { ComponentProps } from 'react'

const linkVariants = cva('no-underline w-fit', {
  variants: {
    variant: {
      callToAction: buttonVariants({ variant: 'callToAction' }),
      logo: 'text-accent-gold font-bold whitespace-nowrap text-2xl md:text-[2rem]',
      underlined:
        'underline underline-offset-4 decoration-text-light decoration-solid decoration-2 hover:text-text-medium hover:decoration-text-medium',
      action:
        'inline-flex items-center gap-2 font-semibold text-accent-gold underline underline-offset-4 decoration-1 hover:decoration-2'
    }
  }
})

type Props = ComponentProps<typeof NextIntlLink> &
  VariantProps<typeof linkVariants>

const Link = ({ variant, className, ...props }: Props) => (
  <NextIntlLink
    className={cn(linkVariants({ variant }), className)}
    {...props}
  />
)

export default Link
