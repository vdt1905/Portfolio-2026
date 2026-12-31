import { useEffect } from 'react'
import Chiku from './components/Chiku'
import { Footer, MotionToggle, Navigation } from './components/Chrome'
import { projects } from './data/portfolio'
import { MotionContext, useMotionState, useRoute } from './lib/hooks'
import { useSmoothScroll } from './lib/scroll'
import CaseStudy, { NotFound } from './pages/CaseStudy'
import Home from './pages/Home'

export default function App() {
  const motion = useMotionState()
  useSmoothScroll(motion.motion)
  const path = useRoute()
  const home = path === '/'
  const slug = path.match(/^\/work\/([^/]+)\/?$/)?.[1]
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    document.title = project ? `${project.name} | Vansh Tandel` : 'Vansh Tandel | Full-Stack & AI Engineer'
  }, [project])

  return (
    <MotionContext.Provider value={motion}>
      <Navigation home={home} />
      <main id="main" key={path}>{home ? <Home /> : slug ? <CaseStudy slug={slug} /> : <NotFound />}</main>
      <Footer />
      <MotionToggle />
      <Chiku />
    </MotionContext.Provider>
  )
}
