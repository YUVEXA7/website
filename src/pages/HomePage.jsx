import { useEffect } from 'react'
import {
  ArrowRight,
  BriefcaseIcon,
  CodeIcon,
  LayersIcon,
} from '../components/Icons'
import { BeliefSection } from '../components/BeliefSection'
import { CareerGuidanceSection } from '../components/CareerGuidanceSection'
import { CoursesSection } from '../components/CoursesSection'
import { HeroArt } from '../components/HeroArt'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { VisionSection } from '../components/VisionSection'
import { WaveField } from '../components/WaveField'
import { Link } from '../router'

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

export function HomePage() {
  useEffect(() => {
    document.title = 'Yuvexa — Learn. Build. Get Placed.'
  }, [])

  return (
    <>
      <div className="page" id="top">
        <PageBackground />
        <SiteHeader
          homeHref="#top"
          contactHref="#contact"
        />

        <main className="shell">
            <div className="hero-stage">
              <WaveField />

              <section className="hero" aria-labelledby="hero-title">
                <div className="hero-copy">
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
                    <Link className="button button--dark button--primary" href="/signup">
                      Start Learning
                      <ArrowRight className="button__arrow" />
                    </Link>
                    <Link
                      className="button button--outline button--secondary"
                      href="/courses#catalog"
                    >
                      Explore Programs
                    </Link>
                  </div>

                  <p className="hero-student-link">
                    Already a student?{' '}
                    <Link href="/login">Sign in to your studio</Link>
                  </p>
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

            <VisionSection />

            <BeliefSection />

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

      <SiteFooter
        homeHref="#top"
        isHome
      />
    </>
  )
}
