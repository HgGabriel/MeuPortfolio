import { useCallback, useEffect, useRef, type RefObject } from 'react'

/** How close (share of the window height) counts as being at the start or end of a section. */
const REACH = 0.2

/** Less movement than this (px) is a nudge, not a wish to go anywhere. */
const NUDGE = 24

/** Quiet time after the scroll ends before gliding, so a slow, continuous
    trackpad scroll is never pushed along halfway. */
const QUIET_MS = 120

/** The glide takes longer the further it goes, within these limits. */
const GLIDE_MS = [320, 700] as const

/** Only for a mouse or trackpad, and never with "reduce motion" on. */
const ALLOWED = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/** Gentle start, long soft landing. */
const ease = (p: number) => {
  const inOut = p * p * (3 - 2 * p)
  const out = 1 - (1 - p) ** 3
  return inOut + (out - inOut) * p
}

/**
 * Section snap: when wheel or trackpad scrolling stops with two sections on screen,
 * glide on until only one is left.
 *
 * Between two sections there are two resting places: the first one's end at the
 * bottom of the window, and the second one's start below the header. (They are one
 * screen apart, and for a section that fits the window its end is also its start.)
 * Someone who was already at one of them goes on to the other, in the direction they
 * scrolled. Someone who arrives from further away, still reading, gets the closest.
 * Because a scroll that starts at a resting place never comes back to it, one slow
 * wheel notch is always enough to move on. CSS `scroll-snap-type` traps those.
 *
 * It only listens (passive) and acts once the scroll has ended and stayed quiet,
 * so it never holds or cancels the wheel. Any new input stops the glide at once;
 * that's why it doesn't use `behavior: 'smooth'`, which ignores the wheel while
 * it runs.
 *
 * Browsers without `scrollend` simply scroll freely.
 * Returns a function that cancels a pending or running settle (e.g. before a menu jump).
 */
export function useSectionSettle(
  rootRef: RefObject<HTMLElement | null>,
  getSectionTop: (el: HTMLElement) => number,
) {
  // Direction of the last wheel input; 0 when the current scroll isn't from the wheel.
  const dirRef = useRef(0)
  // Where the page last stood still. Not read in the wheel handler: a passive listener
  // can run after the browser has already scrolled.
  const restRef = useRef(0)
  const timerRef = useRef(0)
  const frameRef = useRef(0)

  const cancel = useCallback(() => {
    dirRef.current = 0
    clearTimeout(timerRef.current)
    cancelAnimationFrame(frameRef.current)
  }, [])

  useEffect(() => {
    const allowed = window.matchMedia(ALLOWED)
    restRef.current = window.scrollY
    const onWheel = (e: WheelEvent) => {
      // Ctrl + wheel is zoom, not scroll.
      if (e.ctrlKey || e.deltaY === 0) return
      cancel()
      dirRef.current = Math.sign(e.deltaY)
    }
    const onScrollEnd = () => {
      clearTimeout(timerRef.current)
      if (dirRef.current) timerRef.current = window.setTimeout(settle, QUIET_MS)
      else restRef.current = window.scrollY
    }
    const glideTo = (to: number) => {
      const from = window.scrollY
      const time = Math.min(Math.max(Math.abs(to - from) * 0.8, GLIDE_MS[0]), GLIDE_MS[1])
      const begin = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - begin) / time))
        window.scrollTo({ top: from + (to - from) * ease(p), behavior: 'instant' })
        if (p < 1) frameRef.current = requestAnimationFrame(step)
      }
      frameRef.current = requestAnimationFrame(step)
    }
    const settle = () => {
      const dir = dirRef.current
      const y = window.scrollY
      const start = restRef.current
      cancel()
      restRef.current = y
      if (!dir || !allowed.matches || !rootRef.current) return
      const reach = window.innerHeight * REACH
      for (const el of rootRef.current.querySelectorAll<HTMLElement>('[data-sec]')) {
        const begins = getSectionTop(el)
        // Scroll position where the section before this one ends at the window's bottom.
        const previousEnds = el.getBoundingClientRect().top + y - window.innerHeight
        if (y > previousEnds + 1 && y < begins - 1) {
          if (Math.abs(y - start) < NUDGE) return
          const wasThere = dir > 0 ? start >= previousEnds - reach : start <= begins + reach
          const goOn = wasThere ? dir > 0 : begins - y < y - previousEnds
          return glideTo(goOn ? begins : previousEnds)
        }
        // Scrolling back up a long section and almost at its start.
        if (dir < 0 && y > begins + 1 && y - begins <= reach) return glideTo(begins)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    document.addEventListener('scrollend', onScrollEnd)
    // Keyboard, scrollbar and touch scrolling stay exactly where they stop.
    window.addEventListener('keydown', cancel)
    window.addEventListener('pointerdown', cancel)
    return () => {
      cancel()
      window.removeEventListener('wheel', onWheel)
      document.removeEventListener('scrollend', onScrollEnd)
      window.removeEventListener('keydown', cancel)
      window.removeEventListener('pointerdown', cancel)
    }
  }, [rootRef, getSectionTop, cancel])

  return cancel
}
