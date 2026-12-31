import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis = null

/* Eased wheel and anchor scrolling. Off when motion is off; touch stays native. */
export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return
    lenis = new Lenis({ lerp: 0.09, anchors: true, autoRaf: true })
    return () => { lenis.destroy(); lenis = null }
  }, [enabled])
}

/* target: an element or a y position */
export function scrollTo(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.resize() // the page may have just changed height
    lenis.scrollTo(target, { immediate, force: true })
  } else if (typeof target === 'number') window.scrollTo(0, target)
  else target.scrollIntoView()
}
