import { ArrowUpRight } from 'lucide-react'
import { pad } from '../lib/format'

/* A real screenshot when the project is live, otherwise a diagram of how it works. */
export default function ProjectArt({ project, priority = false }) {
  const { name, image, host, flow, kind } = project
  return (
    <div className={`project-art ${image ? 'has-image' : 'has-flow'}`}>
      <div className="browser-bar">
        <span className="dots"><i /><i /><i /></span>
        <span>{host ?? 'how it works'}</span>
        <ArrowUpRight size={11} />
      </div>
      {image
        ? <div className="shot"><img src={image} alt={`${name} interface`} width="1440" height="810" loading={priority ? 'eager' : 'lazy'} /></div>
        : (
          <div className="flow">
            <p className="flow-name">{name}</p>
            <ol>{flow.map((step, i) => <li key={step}><span>{pad(i + 1)}</span>{step}</li>)}</ol>
          </div>
        )}
      <div className="art-label"><span>{kind}</span><span>{image ? 'Live product' : 'System flow'}</span></div>
    </div>
  )
}
