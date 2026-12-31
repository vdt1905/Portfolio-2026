import { useEffect, useRef, useState } from 'react'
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

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  return <Tag ref={useReveal()} className={`reveal ${className}`} {...rest}>{children}</Tag>
}

export function SectionLabel({ children, note }) {
  return <div className="section-label"><span><Signal>{children}</Signal></span><span>{note}</span></div>
}

