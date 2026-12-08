import { useEffect, useRef } from 'react'
import {
  ArrowRight,
  BriefcaseIcon,
  CodeIcon,
  LayersIcon,
  SparkleIcon,
} from './components/Icons'
import { CareerGuidanceSection } from './components/CareerGuidanceSection'
import { CoursesSection } from './components/CoursesSection'
import { HeroIntro } from './components/HeroIntro'
import { PageBackground } from './components/PageBackground'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { VisionSection } from './components/VisionSection'
import { WaveField } from './components/WaveField'
import { useHeroIntro } from './hooks/useHeroIntro'
import heroArtwork from './assets/hero-artwork.webp'

const services = [
  {
    title: 'Learning Tracks',
    description: 'Job-ready skills, built through practice.',
    Icon: CodeIcon,
  },
  {
    title: 'Real Projects',
    description: 'A portfolio employers can trust.',
    Icon: LayersIcon,
  },
  {
    title: 'Placement Support',
    description: 'From interview prep to your first offer.',
    Icon: BriefcaseIcon,
  },
]

function HeroArt() {
  return (
    <div className="hero-art">
      <img
        className="hero-art__image"
        src={heroArtwork}
        alt=""
        draggable="false"
        fetchPriority="high"
      />
    </div>
  )
}

function App() {
  const revealRef = useRef(null)
  const intro = useHeroIntro(revealRef)

  useEffect(() => {
    if (!window.location.hash || window.location.hash.length < 2) return undefined

    let id
    try {
      id = decodeURIComponent(window.location.hash.slice(1))
    } catch {
      return undefined
    }

    // Client-side rendering means the browser's own fragment jump runs before
    // the target section exists. Re-run it once React has mounted the page.
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (!target) return
      const root = document.documentElement
      const previousBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      target.scrollIntoView({ block: 'start' })
      root.style.scrollBehavior = previousBehavior
    })

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <div
        className={['page', intro.className].filter(Boolean).join(' ')}
        id="top"
        style={intro.pageStyle ?? undefined}
      >
        <PageBackground />
        <HeroIntro active={intro.active} stage={intro.stage} onSkip={intro.finish} />

        <main className="shell" inert={intro.active}>
          <div className="intro-reveal" ref={revealRef}>
            <SiteHeader inert={intro.active} />

            <div className="hero-stage">
              <WaveField />

              <section className="hero" aria-labelledby="hero-title">
                <div className="hero-copy">
                  <div className="eyebrow-pill">
                    <SparkleIcon className="eyebrow-pill__icon" />
                    <span>For Students&nbsp; ·&nbsp; Graduates</span>
                  </div>

                  <h1 className="hero-title" id="hero-title">
                    <span>Learn the Skills.</span>
                    <span>Build the Proof.</span>
                    <span>Get Placed.</span>
                  </h1>

                  <p className="hero-description">
                    Yuvexa helps students learn in-demand skills, build real projects,{' '}
                    <br className="hero-description__break" />
                    and get placement support from first interview to first offer.
                  </p>

                  <div className="hero-ctas">
                    <a className="button button--dark button--primary" href="#contact">
                      Start Learning
                      <ArrowRight className="button__arrow" />
                    </a>
                    <a className="button button--outline button--secondary" href="#services">
                      Explore Programs
                    </a>
                  </div>
                </div>

                <HeroArt />
              </section>

              <section className="services" id="services" aria-label="What we do">
                <div className="services__grid">
                  {services.map(({ title, description, Icon }) => (
                    <article className="service" key={title}>
                      <div className="service__icon">
                        <Icon className="service__icon-glyph" />
                      </div>
                      <div className="service__copy">
                        <h2>{title}</h2>
                        <p>{description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <VisionSection />

          <CareerGuidanceSection />

          <CoursesSection />

          <div className="page-closing">
            <p>Your next chapter starts here.</p>
            <a className="button button--dark page-closing__button" href="#contact">
              Get started
              <ArrowRight className="button__arrow" />
            </a>
          </div>
        </main>
      </div>

      <SiteFooter inert={intro.active} />
    </>
  )
}

export default App
