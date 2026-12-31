import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import ProjectArt from '../components/ProjectArt'
import { A, Heading, Reveal, SectionLabel, Signal, TextLink } from '../components/ui'
import { pad } from '../lib/format'

export default function CaseStudy({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  return (
    <article className="case">
      <header className="chapter case-head">
        <A className="text-link" href="/#work"><ArrowLeft size={15} /><Signal>All work</Signal></A>
        <span className="eyebrow accent">{pad(index + 1)} / {p.kind.toUpperCase()}</span>
        <h1>{p.name}</h1>
        <div className="case-intro">
          <p>{p.line}</p>
          <div className="case-links">
            {p.live && <A className="pill-link" href={p.live}><Signal>Open the live site</Signal><ArrowUpRight size={16} /></A>}
            <TextLink href={p.repo}>View the source</TextLink>
          </div>
        </div>
        {p.award && <p className="case-award"><i className="live-dot" />{p.award}</p>}
        <ProjectArt project={p} priority />
      </header>
      <section className="chapter">
        <SectionLabel note={p.name.toUpperCase()}>THE THINKING</SectionLabel>
        <div className="case-columns">
          <Reveal><Heading>The <em>problem</em></Heading><p>{p.problem}</p></Reveal>
          <Reveal><Heading>The <em>approach</em></Heading><p>{p.approach}</p></Reveal>
        </div>
      </section>
      <section className="chapter">
        <SectionLabel note={p.tech.join(' · ').toUpperCase()}>WHAT IT DOES</SectionLabel>
        <ol className="case-features">{p.features.map((f, i) => <Reveal order={i} as="li" key={f}><span>{pad(i + 1)}</span>{f}</Reveal>)}</ol>
        {p.image && <ol className="case-flow" aria-label="System flow">{p.flow.map((s) => <li key={s}>{s}</li>)}</ol>}
      </section>
      <A className="case-next" href={`/work/${next.slug}`}><span className="eyebrow">NEXT PROJECT</span><span>{next.name}<ArrowUpRight size={34} /></span></A>
    </article>
  )
}

export function NotFound() {
  return (
    <section className="chapter not-found">
      <span className="eyebrow accent">404</span>
      <h1>Nothing <em>here.</em></h1>
      <TextLink href="/">Back to the homepage</TextLink>
    </section>
  )
}
