import { cn } from '@/lib/utils'

import { Clocks as Props } from '../../../globals'

// The drawing covers the 24 hours around midnight UTC, which falls in its middle
const BAR = 'flex h-12 rounded-lg overflow-hidden text-sm font-semibold'
const DAY = 'flex items-center px-3'
const OTHER_DAY = 'bg-white/5 text-text-dark'

/** The city, and its time beside the line that marks the moment */
const Place = ({ name, time }: { name: string; time: string }) => (
  <p className="grid grid-cols-2 text-sm text-text-medium">
    <span>{name}</span>
    <span className="pl-2 font-semibold text-accent-gold">{time}</span>
  </p>
)

/** One moment, which is already the 6th in Madrid and still the 5th in Mexico City */
const Clocks = ({ moment, places, days, shown, caption }: Props) => {
  return (
    <figure className="flex flex-col gap-4 rounded-2xl bg-primary-dark p-4 md:p-6">
      <div aria-hidden className="relative flex flex-col gap-3">
        <p className="self-center pb-1 text-center font-semibold text-accent-gold">
          {moment}
        </p>
        <div className="absolute inset-x-0 top-8 bottom-0 z-10 mx-auto w-0.5 bg-accent-gold" />
        <div className="flex flex-col gap-1">
          <Place name={places.madrid} time="02:00" />
          <div className={BAR}>
            {/* 6 October starts in Madrid at 22:00 UTC */}
            <span className={cn(DAY, OTHER_DAY, 'w-[41.67%]')}>
              {days.fifth}
            </span>
            <span
              className={cn(
                DAY,
                'grow justify-end bg-primary-light ring-1 ring-inset ring-white/20'
              )}
            >
              {shown.madrid}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <Place name={places.mexico} time="18:00" />
          <div className={BAR}>
            {/* 6 October starts in Mexico City at 06:00 UTC */}
            <span className={cn(DAY, 'w-3/4 bg-error-dark')}>
              {shown.mexico}
            </span>
            <span className={cn(DAY, OTHER_DAY, 'grow')}>{days.sixth}</span>
          </div>
        </div>
      </div>
      <figcaption className="text-sm text-text-medium">{caption}</figcaption>
    </figure>
  )
}

export default Clocks
