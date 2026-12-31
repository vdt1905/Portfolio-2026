import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react'
import { profile, socials } from '../data/portfolio'
import { useMotion } from '../lib/hooks'
import { scrollTo } from '../lib/scroll'
import { A, Signal } from './ui'

const LINKS = [['Work', 'work'], ['About', 'about'], ['Workbench', 'bench'], ['Learning', 'learning']]

export function Navigation({ home }) {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 300); last = y }
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const to = (id) => (home ? `#${id}` : `/#${id}`)
  const close = () => setOpen(false)
  return (
    <>
      <div className="scroll-progress" ref={bar} />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="navigation" data-hidden={hidden && !open}>
        <A className="wordmark" href={home ? '#top' : '/'} onClick={close}>{profile.first} {profile.last}</A>
        <nav id="main-nav" className="nav-links" data-open={open} aria-label="Main navigation">
          {LINKS.map(([name, id]) => (
            <A key={id} href={to(id)} onClick={close}><Signal>{name}</Signal></A>
          ))}
          <A className="nav-contact" href={to('contact')} onClick={close}><Signal>Say hello</Signal><ArrowUpRight size={15} /></A>
        </nav>
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </header>
    </>
  )
}

export function MotionToggle() {
  const { motion, toggle } = useMotion()
  return (
    <button className="motion-toggle" aria-pressed={motion} onClick={toggle} aria-label="Animations">
      {motion ? <Pause size={11} /> : <Play size={11} />}<span>MOTION {motion ? 'ON' : 'OFF'}</span>
    </button>
  )
}

export function Footer() {
  const links = [['LinkedIn', socials.linkedin], ['GitHub', socials.github], ['LeetCode', socials.leetcode], ['Résumé', socials.resume]]
  return (
    <footer className="footer">
      <div className="footer-main">
        <span className="wordmark">{profile.first} {profile.last}<i>.</i></span>
        <div className="footer-links">
          {links.map(([name, href]) => <A key={name} href={href}>{name} <ArrowUpRight size={12} /></A>)}
        </div>
        <button className="to-top" aria-label="Back to top" onClick={() => scrollTo(0)}><ArrowUp size={17} /></button>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VANSH TANDEL</span>
        <span>DESIGNED TO BE READ. BUILT TO LAST.</span>
        <span>{profile.city.toUpperCase()}</span>
      </div>
    </footer>
  )
}
