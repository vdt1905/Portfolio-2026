import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Copy, Minus, Plus } from 'lucide-react'
import { SiGithub, SiLeetcode } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import {
  approach, bench, certifications, milestones, profile, projects, proof, quotes, results, socials, timeline,
} from '../data/portfolio'
import { useMotion } from '../lib/hooks'
import DotField from '../components/DotField'
import PortraitDust from '../components/PortraitDust'
import ProjectArt from '../components/ProjectArt'
import SignalExplorer from '../components/SignalExplorer'
import { A, Heading, Reveal, ScrollText, SectionLabel, Signal, TextLink } from '../components/ui'
import { pad } from '../lib/format'

function Hero() {
  const { motion } = useMotion()
  const ref = useRef(null)
  const portrait = useRef(null)

  useEffect(() => {
    if (!motion) return
    const el = ref.current
    const move = (e) => {
      el.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      el.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3))
    }
    const scroll = () => el.style.setProperty('--sy', Math.min(1, window.scrollY / window.innerHeight).toFixed(3))
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      for (const p of ['--px', '--py', '--sy']) el.style.removeProperty(p)
    }
  }, [motion])

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-portrait" ref={portrait}><img src={profile.portrait} alt="Portrait of Vansh Tandel" width="1127" height="1396" fetchPriority="high" /></div>
      <PortraitDust portrait={portrait} />
      <div className="hero-topline"><span><i className="live-dot" />Engineer. Problem solver. Builder.</span><span>Based in Ahmedabad · Open to roles</span></div>
      <div className="hero-side"><b>01 / NOW</b><i>+</i><span>FULL STACK<br />AI AGENTS<br />DEVOPS</span></div>
      <div className="hero-content">
        <span className="hero-kicker"><Signal>SOFTWARE THAT EARNS ITS PLACE</Signal></span>
        <h1><span className="line-mask"><span>{profile.first} <em>{profile.last}</em></span></span></h1>
        <p>I build full-stack products and AI agents<br /> that hold up outside the demo.</p>
        <div className="hero-actions">
          <a className="pill-link" href="#work"><Signal>See what I’ve built</Signal></a>
          <TextLink href="#contact">Get in touch</TextLink>
        </div>
      </div>
      <div className="hero-bottom"><a href="#about"><i aria-hidden="true" />Scroll <ArrowDown size={14} aria-hidden="true" /></a><span>B.TECH CSE · CLASS OF 2027</span><span /></div>
    </section>
  )
}

function Proof() {
  return (
    <section className="proof" aria-label="Highlights">
      {proof.map((p) => <div key={p.text}><strong>{p.value}<span>{p.mark}</span></strong><p>{p.text}</p></div>)}
      <a className="text-link" href="#results"><Signal>See the results</Signal><ArrowDown size={15} /></a>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="chapter">
      <SectionLabel note="CURIOUS BY DEFAULT">01 / WHO’S BUILDING</SectionLabel>
      <div className="about-grid">
        <SignalExplorer />
        <Reveal className="about-copy">
          <Heading>Good software<br />feels obvious.<br /><em>Making it isn’t.</em></Heading>
          <ScrollText className="lead">I’m a final-year engineer who likes the hard middle part.</ScrollText>
          <p>I study Computer Science at Nirma University and spend most of my time on <strong>agent pipelines, real-time backends and the interfaces that make them usable.</strong> Four hackathons taught me to scope quickly. The projects since have taught me to finish.</p>
          <TextLink href={socials.resume}>Read my résumé</TextLink>
          <div className="notes"><span>SYSTEMS THINKER.</span><span>FAST LEARNER.</span><span>FINISHER.</span></div>
        </Reveal>
      </div>
    </section>
  )
}

function WorkPiece({ project, number }) {
  const href = `/work/${project.slug}`
  return (
    <Reveal as="article" order={number === 3 ? 1 : 0} className={`work-piece card ${number === 1 ? 'is-lead' : ''}`}>
      <A className="work-art" href={href} aria-label={`Read about ${project.name}`}>
        <ProjectArt project={project} />
        <span className="round-arrow"><ArrowUpRight size={19} /></span>
      </A>
      <div className="work-caption">
        <span className="work-number">{pad(number)}</span>
        <div>
          <span className="eyebrow">{project.kind}</span>
          <h3><A href={href}>{project.name}</A></h3>
          <p>{project.line}</p>
          <TextLink href={href}>Read the case study</TextLink>
        </div>
      </div>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" className="chapter">
      <SectionLabel note="DESIGNED. ENGINEERED. DEMOED.">02 / SELECTED WORK</SectionLabel>
      <Reveal className="split-heading">
        <Heading>Less talk.<br /><em>More working software.</em></Heading>
        <p>Skin scans that write their own report.<br />Meters that warn you early.<br />Papers that format themselves.</p>
      </Reveal>
      <div className="work-gallery">{projects.slice(0, 3).map((p, i) => <WorkPiece key={p.slug} project={p} number={i + 1} />)}</div>
      <Reveal className="work-more">
        <span className="eyebrow">ALSO WORTH A LOOK</span>
        {projects.slice(3).map((p, i) => (
          <A key={p.slug} href={`/work/${p.slug}`} className="work-row">
            <span><small>{pad(i + 4)} / {p.kind.toUpperCase()}</small>{p.name}{p.badge && <b>{p.badge}</b>}</span><ArrowUpRight size={24} />
          </A>
        ))}
        <TextLink href={socials.github}>Everything else on GitHub</TextLink>
      </Reveal>
    </section>
  )
}

function Quote({ text, source, href }) {
  return (
    <figure className="quote">
      <blockquote><ScrollText>{`“${text}”`}</ScrollText></blockquote>
      <figcaption className="eyebrow">VIRAT KOHLI · <A href={href}>{source}</A></figcaption>
    </figure>
  )
}

function Approach() {
  const [open, setOpen] = useState(0)
  const [shown, setShown] = useState(0)
  const item = approach[shown]
  const pick = (i) => { setOpen(open === i ? -1 : i); setShown(i) }
  return (
    <section id="approach" className="chapter">
      <SectionLabel note="PROCESS OVER LUCK">03 / HOW I WORK</SectionLabel>
      <div className="approach-grid">
        <div>
          <Heading>Start small.<br /><em>Think it through.</em></Heading>
          <p className="muted">Pick an area to see the steps behind it.</p>
          <div className="path" aria-live="polite">
            <span className="eyebrow accent"><Signal>{item.area}</Signal></span>
            <ol>{item.steps.map((s, i) => <li key={s}><span>{pad(i + 1)}</span>{s}</li>)}</ol>
            <TextLink href={item.link.href}>{item.link.text}</TextLink>
          </div>
        </div>
        <div className="accordion">
          {approach.map((a, i) => (
            <article key={a.area} data-open={open === i}>
              <h3><button aria-expanded={open === i} aria-controls={`approach-${i}`} onClick={() => pick(i)}>
                <span><small>{pad(i + 1)} / {a.area}</small>{a.title}</span>{open === i ? <Minus size={18} /> : <Plus size={18} />}
              </button></h3>
              <div className="accordion-body" id={`approach-${i}`} inert={open !== i}><div><p>{a.text}</p><p className="strengths">{a.skills}</p></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section id="results" className="chapter warm">
      <SectionLabel note="PRESSURE-TESTED">04 / RESULTS</SectionLabel>
      <Reveal className="split-heading">
        <Heading>A deadline is honest.<br /><em>So is a leaderboard.</em></Heading>
        <p>Four events, four different problems,<br />and something working at the end of each.</p>
      </Reveal>
      <Reveal className="result-lead">
        <div className="result-value">2<em>nd</em></div>
        <div>
          <h3>Runner-Up,<br />Hackamined 2026.</h3>
          <p>DocLing AI in the Paperpal Track: six agents that turn a rough manuscript into a correctly formatted paper.</p>
          <TextLink href="/work/docling-ai">How it works</TextLink>
        </div>
      </Reveal>
      <div className="result-pair">
        {results.map((r, i) => <Reveal order={i} key={r.title}><strong>{r.value}</strong><h3>{r.title}</h3><p>{r.text}</p></Reveal>)}
        <Reveal order={2} className="principle"><span className="eyebrow">WHAT I TOOK FROM IT</span><p>Cut the scope.<br />Test the scary part first.<br /><em>Leave time to polish.</em></p></Reveal>
      </div>
      <Reveal className="story">
        <div>
          <span className="eyebrow">HACKATHONS / 2025 – 2026</span>
          <h3>It began with one team.<br /><em>And a skin-disease classifier.</em></h3>
          <p>At HackNUthon I led a multidisciplinary team against the clock. That project is <strong>ShushrutAI</strong>, and its agent-first approach carried into the ones that followed.</p>
          <TextLink href="/work/shushrutai">The first chapter</TextLink>
        </div>
        <div className="milestones">{milestones.map((m) => <div key={m.when}><span>{m.when}</span><p><b>{m.bold}</b> {m.text}</p></div>)}</div>
      </Reveal>
    </section>
  )
}

function Bench() {
  const [group, setGroup] = useState('All')
  const items = bench.filter((b) => group === 'All' || b.group === group)
  return (
    <section id="bench" className="chapter">
      <SectionLabel note="EXPERIMENTS. STUDIES. SIDE ROADS.">05 / THE WORKBENCH</SectionLabel>
      <Reveal className="split-heading is-stacked">
        <Heading>Smaller builds.<br /><em>Bigger lessons.</em></Heading>
        <p>Not everything needs to be a product. Some things I build just to find out how they work.</p>
      </Reveal>
      <div className="bench-controls">
        <div role="group" aria-label="Filter builds">
          {['All', 'AI', 'Web', 'Systems'].map((g) => <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g === 'All' ? 'All builds' : g}</button>)}
        </div>
        <span className="bench-count" aria-live="polite">{items.length} {items.length === 1 ? 'build' : 'builds'}</span>
        <TextLink href={socials.github}>Browse my GitHub</TextLink>
      </div>
      <div className="bench-grid">
        {items.map((b, i) => (
          <Reveal as="article" order={i % 3} key={b.name} className="bench-card card">
            <A href={b.href} className="bench-screen" tabIndex={-1} aria-hidden="true">
              {b.image ? <img src={b.image} alt="" width="1440" height="810" loading="lazy" /> : <DotField shape={b.art} />}
              <span className="round-arrow"><ArrowUpRight size={18} /></span>
              <span className="tag">{b.group}</span>
            </A>
            <span className="eyebrow">{b.kind}</span>
            <h3>{b.name}</h3>
            <p>{b.text}</p>
            <TextLink href={b.href}>{b.cta}</TextLink>
          </Reveal>
        ))}
      </div>
      <Reveal className="social">
        <div><span className="eyebrow">FIND ME ELSEWHERE</span><h3>Same person.<br /><em>Other tabs.</em></h3></div>
        <A href={socials.github} className="social-card"><SiGithub size={21} /><span className="eyebrow">GITHUB / VDT1905</span><h4>The code,<br /><em>commits and all.</em></h4><p>Hackathon builds, experiments and the projects on this page.</p><span className="social-action">Explore my GitHub <ArrowUpRight size={16} /></span></A>
        <A href={socials.linkedin} className="social-card"><FaLinkedin size={21} /><span className="eyebrow">LINKEDIN / VANSH TANDEL</span><h4>The career,<br /><em>as it happens.</em></h4><p>What I’m working on, and the best place to talk about roles.</p><span className="social-action">Connect on LinkedIn <ArrowUpRight size={16} /></span></A>
      </Reveal>
      <A className="wide-link" href={socials.leetcode}><SiLeetcode size={18} /><span>Data structures and algorithms practice on LeetCode</span><ArrowUpRight size={18} /></A>
    </section>
  )
}

function Learning() {
  return (
    <section id="learning" className="chapter">
      <SectionLabel note="COURSES, CERTIFICATES, CURIOSITY">06 / STILL LEARNING</SectionLabel>
      <Reveal className="banner">
        <DotField shape="wave" />
        <div>
          <span className="eyebrow">THE PART THAT NEVER SHIPS</span>
          <Heading>Stay a student.<br />Stay <em>useful.</em></Heading>
          <A className="pill-link" href={socials.resume}><Signal>Open my résumé</Signal><ArrowUpRight size={16} /></A>
        </div>
        <span className="eyebrow banner-note">NIRMA UNIVERSITY · 2023 – 2027</span>
      </Reveal>
      <div className="learning-grid">
        <Reveal>
          <h3>Coursework gives me the theory.<br />These fill in the rest.</h3>
          <p>A structured course is still the quickest way I know into an unfamiliar field. I’m currently deep in NLP and preparing for the AWS Cloud Practitioner exam.</p>
          <div className="notes"><span>DSA</span><span>OPERATING SYSTEMS</span><span>OOP</span><span>MACHINE LEARNING</span></div>
        </Reveal>
        <Reveal as="ul" className="certs">
          {certifications.map((c) => <li key={c.name}><div><small>{c.by}</small>{c.name}</div>{c.status && <b>{c.status}</b>}</li>)}
        </Reveal>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="chapter">
      <SectionLabel note="THE STORY SO FAR">INTERLUDE / IN PROGRESS</SectionLabel>
      <div className="journey-grid">
        <Reveal><Heading>One semester<br /><em>at a time.</em></Heading></Reveal>
        <div className="timeline">{timeline.map((t) => <Reveal as="article" key={t.when}><span>{t.when}</span><h3>{t.title}</h3><p>{t.text}</p></Reveal>)}</div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the mail link still works */ }
  }
  return (
    <section id="contact" className="chapter contact">
      <SectionLabel note="YOUR MOVE">07 / WHAT’S NEXT</SectionLabel>
      <Reveal className="contact-inner">
        <span className="eyebrow"><i className="live-dot" />OPEN TO SDE, AI AND DEVOPS ROLES</span>
        <Heading>Got a hard problem?<br /><em>I’d like to hear it.</em></Heading>
        <a className="contact-cta" href={`mailto:${profile.email}`}><Signal>Write to me</Signal><ArrowUpRight size={24} /></a>
        <button className="copy-email" onClick={copy}>{copied ? 'Copied to clipboard' : profile.email} {copied ? <Check size={14} /> : <Copy size={14} />}</button>
        <p>Internships, full-time roles, hackathon teams, or a good question.</p>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return <><Hero /><div className="solid"><Proof /><About /><Work /><Quote {...quotes.work} /><Approach /><Quote {...quotes.belief} /><Results /><Bench /><Learning /><Quote {...quotes.growth} /><Journey /><Contact /></div></>
}
