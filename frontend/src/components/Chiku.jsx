import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, X } from 'lucide-react'
import { STARTERS, ask } from '../lib/chiku'
import { useMotion } from '../lib/hooks'
import { A } from './ui'

const WELCOME = {
  from: 'chiku', links: [], ideas: STARTERS,
  text: 'Hi, I’m Chiku! I know my way around Vansh’s portfolio. What would you like to see?',
}

/* Rules first, then Gemini, then the offline answer if Gemini can't be reached. */
async function answer(question, history, project, server) {
  const local = ask(question, project)
  if (local.final || !server.current) return local
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, project, history: history.slice(-6).map(({ from, text }) => ({ from, text })) }),
      signal: AbortSignal.timeout(12000),
    })
    if (res.status === 503) server.current = false // no API key configured
    if (!res.ok) return local
    const reply = await res.json()
    return reply.text ? reply : local
  } catch {
    return local
  }
}

function Face() {
  return (
    <svg className="chiku-face" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M11 18 9 6l11 6M37 18l2-12-11 6" fill="#8c8c8c" stroke="#8c8c8c" strokeWidth="3" strokeLinejoin="round" />
      <rect x="6" y="11" width="36" height="31" rx="15" fill="#ececec" />
      <rect x="11" y="18" width="26" height="16" rx="8" fill="#161616" />
      <g className="chiku-eyes" fill="#fff"><circle cx="19" cy="26" r="2.8" /><circle cx="29" cy="26" r="2.8" /></g>
      <path d="M21 37.5q3 2.2 6 0" fill="none" stroke="#161616" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function Chiku() {
  const { motion } = useMotion()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const project = useRef(null)
  const server = useRef(true)
  const button = useRef(null)
  const input = useRef(null)
  const log = useRef(null)

  useEffect(() => {
    if (!open) return
    /* On touch screens, focusing would pop the keyboard over the welcome message. */
    if (window.matchMedia('(hover: hover)').matches) input.current.focus()
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  useEffect(() => {
    const box = log.current
    if (!box) return
    /* Show a new reply from its first line; otherwise stay at the bottom. */
    const last = box.lastElementChild
    box.scrollTop = Math.min(box.scrollHeight, last.offsetTop - box.offsetTop - 80)
  }, [messages, typing, open])

  const send = async (question) => {
    const text = question.trim()
    if (!text || typing) return
    setDraft('')
    setMessages((m) => [...m, { from: 'user', text }])
    setTyping(true)
    const pause = new Promise((done) => setTimeout(done, motion ? 550 : 0))
    const [reply] = await Promise.all([answer(text, messages.slice(1), project.current, server), pause])
    project.current = reply.project ?? null
    setMessages((m) => [...m, { from: 'chiku', ...reply }])
    setTyping(false)
  }
  const follow = (href) => {
    if (href.startsWith('/') && window.innerWidth <= 600) setOpen(false)
  }
  const ideas = typing ? [] : messages.at(-1).ideas ?? []

  return (
    <>
      {open && (
        <section className="chiku-panel" id="chiku" role="dialog" aria-label="Chat with Chiku" data-lenis-prevent>
          <header className="chiku-head">
            <Face />
            <div><h2>Chiku</h2><p>Ask me about Vansh’s portfolio</p></div>
            <button aria-label="Close chat" onClick={() => { setOpen(false); button.current.focus() }}><X size={18} /></button>
          </header>
          <div className="chiku-log" ref={log} role="log" aria-live="polite" tabIndex={0}>
            {messages.map((m, i) => (
              <div key={i} className={`chiku-msg ${m.from === 'user' ? 'is-user' : ''}`}>
                <p>{m.text}</p>
                {m.items && <ul>{m.items.map((t) => <li key={t}>{t}</li>)}</ul>}
                {m.links?.length > 0 && (
                  <div className="chiku-links">
                    {m.links.map((l) => <A key={l.href} href={l.href} onClick={() => follow(l.href)}>{l.text}<ArrowUpRight size={12} /></A>)}
                  </div>
                )}
              </div>
            ))}
            {typing && <div className="chiku-msg chiku-typing" aria-label="Chiku is typing"><i /><i /><i /></div>}
          </div>
          {ideas.length > 0 && <div className="chiku-ideas">{ideas.map((t) => <button key={t} onClick={() => send(t)}>{t}</button>)}</div>}
          <form className="chiku-form" onSubmit={(e) => { e.preventDefault(); send(draft) }}>
            <input ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={300} placeholder="Ask about projects, skills…" aria-label="Your question" autoComplete="off" />
            <button aria-label="Send" disabled={!draft.trim() || typing}><ArrowUp size={18} /></button>
          </form>
          <p className="chiku-note">Questions may be sent to Google Gemini, which can make mistakes. Please don’t share private details.</p>
        </section>
      )}
      <button ref={button} className="chiku-button" aria-label={open ? 'Close Chiku' : 'Chat with Chiku'} aria-expanded={open} aria-controls="chiku" onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Face />}
      </button>
    </>
  )
}
