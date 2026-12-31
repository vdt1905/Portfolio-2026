import { Children, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { navigate, useMotion, useReveal } from '../lib/hooks'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/+×·'

/* Text that briefly scrambles on hover, and whenever its value changes. */
export function Signal({ children }) {
  const { motion } = useMotion()
  const [live, setLive] = useState(null)
  const timer = useRef(0)
  const previous = useRef(children)

  const run = () => {
    if (!motion) return
    clearInterval(timer.current)
    let frame = 0
    timer.current = setInterval(() => {
      const settled = ++frame * 1.4
      if (settled >= children.length) { clearInterval(timer.current); setLive(null); return }
      setLive([...children].map((c, i) => (i < settled || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
    }, 28)
  }
  useEffect(() => {
    if (previous.current !== children) { previous.current = children; run() }
  })
  useEffect(() => () => clearInterval(timer.current), [])

  return (
    <span className="signal-text" onPointerEnter={run}>
      <span className="signal-size">{children}</span>
      <span className="signal-live" aria-hidden="true">{live ?? children}</span>
    </span>
  )
}

/* Internal paths use the router; hashes stay native; the rest opens in a new tab. */
export function A({ href, children, ...rest }) {
  if (href.startsWith('#') || href.startsWith('mailto:')) return <a href={href} {...rest}>{children}</a>
  if (href.startsWith('/') && !href.includes('.')) {
    const go = (e) => {
      rest.onClick?.(e)
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      navigate(href)
    }
    return <a href={href} {...rest} onClick={go}>{children}</a>
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
}

export function TextLink({ href, children, className = '' }) {
  return <A href={href} className={`text-link ${className}`}><Signal>{children}</Signal><ArrowUpRight size={15} /></A>
}

/* `order` staggers siblings that enter together. */
export function Reveal({ as: Tag = 'div', className = '', order = 0, children, ...rest }) {
  return <Tag ref={useReveal()} className={`reveal ${className}`} style={{ '--order': order }} {...rest}>{children}</Tag>
}

/* A heading whose lines (split at <br />) slide up from behind a mask. */
export function Heading({ as: Tag = 'h2', children }) {
  const lines = [[]]
  Children.toArray(children).forEach((child) => {
    if (child.type === 'br') lines.push([])
    else lines[lines.length - 1].push(child)
  })
  return (
    <Tag ref={useReveal()} className="lines">
      {lines.map((line, i) => <span key={i} className="line"><span style={{ '--order': i }}>{line}</span></span>)}
    </Tag>
  )
}

/* A paragraph whose words brighten as it moves up the screen. */
export function ScrollText({ children, className = '' }) {
  const { motion } = useMotion()
  const ref = useRef(null)
  const words = children.split(' ')
  useEffect(() => {
    if (!motion) return
    const el = ref.current
    const update = () => {
      const top = el.getBoundingClientRect().top / window.innerHeight
      const lit = Math.min(1, Math.max(0, (0.92 - top) / 0.4)) * el.children.length
      ;[...el.children].forEach((w, i) => { w.style.opacity = 0.18 + 0.82 * Math.min(1, Math.max(0, lit - i)) })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      ;[...el.children].forEach((w) => { w.style.opacity = '' })
    }
  }, [motion])
  return <p ref={ref} className={className}>{words.map((w, i) => <span key={i}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}</p>
}

export function SectionLabel({ children, note }) {
  return <div className="section-label"><span><Signal>{children}</Signal></span><span>{note}</span></div>
}

