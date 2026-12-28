import { buttonVariants } from '@/components/Button/Button'
import { cn } from '@/lib/utils'
import { type VariantProps, cva } from 'class-variance-authority'
import { Link as NextIntlLink } from 'navigation'
import { ComponentProps } from 'react'

const linkVariants = cva('no-underline w-fit', {
  variants: {
    variant: {
      callToAction: buttonVariants({ variant: 'callToAction' }),
      callToActionSecondary: buttonVariants({
        variant: 'callToActionSecondary'
      }),
      heading: 'text-accent-gold',
      logo: 'text-accent-gold font-bold whitespace-nowrap text-2xl md:text-[2rem]',
      logoSmall: 'text-accent-gold font-bold text-lg text-xl leading-none h-6',
      small:
        'text-text-dark text-sm flex gap-2 items-center hover:text-text-medium hover:underline hover:underline-offset-[0.125rem] hover:decoration-text-medium hover:decoration-solid hover:decoration-[0.0625rem]',
      underlined:
        'underline underline-offset-4 decoration-text-light decoration-solid decoration-2 hover:text-text-medium hover:decoration-text-medium',
      action:
        'inline-flex items-center gap-2 font-semibold text-accent-gold underline underline-offset-4 decoration-1 hover:decoration-2',
      solid:
        'text-text-dark hover:text-text-medium hover:underline hover:underline-offset-[0.125rem] hover:decoration-text-medium hover:decoration-solid hover:decoration-[0.0625rem]'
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
