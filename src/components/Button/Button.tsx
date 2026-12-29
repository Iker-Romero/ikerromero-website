import { cva } from 'class-variance-authority'

/** The look of a button. The site has none: these are for links. */
export const buttonVariants = cva(
  'px-6 h-12 w-fit cursor-pointer rounded-3xl flex items-center justify-center gap-2 font-bold',
  {
    variants: {
      variant: {
        callToAction:
          'border-none bg-accent-gold text-primary-dark hover:bg-accent-orange hover:scale-105 transition-[background,transform] duration-300',
        callToActionSecondary:
          'border-[3px] border-accent-gold hover:border-accent-orange hover:scale-105 transition-[border-color,transform] duration-300'
      }
    },
    defaultVariants: { variant: 'callToAction' }
  }
)
