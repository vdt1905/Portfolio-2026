import { createContext, useContext, useEffect, useRef, useState } from 'react'

export const MotionContext = createContext({ motion: true, toggle: () => {} })
export const useMotion = () => useContext(MotionContext)

export function useMotionState() {
  const [motion, setMotion] = useState(() => {
    const saved = localStorage.getItem('motion')
    if (saved) return saved === 'on'
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
  }, [motion])
  const toggle = () => {
    localStorage.setItem('motion', motion ? 'off' : 'on')
    setMotion(!motion)
  }
  return { motion, toggle }
}

/* Adds .is-in to an element the first time it enters the viewport. */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

export function navigate(href) {
  window.history.pushState(null, '', href)
  window.dispatchEvent(new Event('routechange'))
}

/* Minimal router: tracks pathname and scrolls to the hash or the top. */
export function useRoute() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const push = () => {
      setPath(window.location.pathname)
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }))
    }
    const pop = () => setPath(window.location.pathname)
    window.addEventListener('routechange', push)
    window.addEventListener('popstate', pop)
    return () => {
      window.removeEventListener('routechange', push)
      window.removeEventListener('popstate', pop)
    }
  }, [])
  return path
}
