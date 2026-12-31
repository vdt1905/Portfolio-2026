import { useState } from 'react'
import { disciplines } from '../data/portfolio'
import DotField from './DotField'
import { Signal, TextLink } from './ui'
import { pad } from '../lib/format'

export default function SignalExplorer() {
  const [active, setActive] = useState(0)
  const item = disciplines[active]
  return (
    <div className="explorer">
      <div className="explorer-top"><span>THREE HABITS. ONE ENGINEER.</span><span>{pad(active + 1)} / {pad(disciplines.length)}</span></div>
      <div className="explorer-visual">
        <DotField shape={item.shape} />
        <span className="explorer-label"><Signal>{item.label}</Signal></span>
      </div>
      <div className="explorer-options" role="group" aria-label="Explore how I work">
        {disciplines.map((d, i) => (
          <button key={d.name} aria-pressed={i === active} onClick={() => setActive(i)}>{d.name}<span aria-hidden="true">↗</span></button>
        ))}
      </div>
      <div className="explorer-story" aria-live="polite">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <TextLink href={item.link.href}>{item.link.text}</TextLink>
      </div>
    </div>
  )
}
