import { Fragment } from 'react'

const LABELS = ['00', '01', '02', '03', '04', '05']

interface NumberRailProps {
  section: number
  onNav: (i: number) => void
}

export default function NumberRail({ section, onNav }: NumberRailProps) {
  return (
    <div className="pointer-events-none fixed inset-y-0 left-[1.875rem] xl:left-[3.125rem] 2xl:left-[max(3.125rem,calc(50%-46.875rem))] z-40 hidden flex-col items-center justify-center lg:flex">
      {LABELS.map((label, i) => {
        const active = section === i
        const isPast = i < section

        // Past sections are slightly highlighted/brighter, active is accent, future is muted/30
        let stateClasses = ''
        if (active) {
          stateClasses = 'scale-125 font-bold text-accent'
        } else if (isPast) {
          stateClasses = 'scale-100 font-medium text-fg/80'
        } else {
          stateClasses = 'scale-100 font-normal text-muted/30'
        }

        return (
          <Fragment key={label}>
            <span
              onClick={() => onNav(i)}
              className={`pointer-events-auto cursor-pointer font-poppins text-[0.9375rem] tracking-[0.0625rem] transition-all duration-[250ms] hover:text-accent ${stateClasses}`}
            >
              {label}
            </span>
            {i < LABELS.length - 1 && (
              <div
                className={`flex items-center justify-center transition-all duration-300 ease-in-out ${
                  section === i ? 'h-[5.875rem]' : 'h-[1.375rem]'
                }`}
              >
                <div
                  className={`w-[0.0625rem] bg-muted/40 transition-all duration-300 ease-in-out ${
                    section === i ? 'h-[4.875rem] opacity-100' : 'h-0 opacity-0'
                  }`}
                />
              </div>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}

