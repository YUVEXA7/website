import { useEffect } from 'react'
import {
  ArrowRight,
  BriefcaseIcon,
  CodeIcon,
  LayersIcon,
} from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { Link } from '../router'
import './InfoPages.css'

const steps = [
  {
    number: '01',
    title: 'Career mapping',
    copy: 'Start with a 1:1 conversation about your strengths, interests, and the roles worth aiming for.',
  },
  {
    number: '02',
    title: 'Resume & portfolio',
    copy: 'Turn your projects and skills into a story that gets past the first screen.',
  },
  {
    number: '03',
    title: 'Interview practice',
    copy: 'Work through real interview scenarios with honest feedback and focused preparation.',
  },
  {
    number: '04',
    title: 'Offer support',
    copy: 'Navigate applications, referrals, and negotiations with someone in your corner.',
  },
]

const pillars = [
  {
    index: '01',
    title: 'Learning Tracks',
    description: 'Job-ready skills, built through practice.',
    detail:
      'Six specialized career domains—from AI and data to cybersecurity, marketing, and embedded systems—each with focused curriculum topics.',
    Icon: CodeIcon,
  },
  {
    index: '02',
    title: 'Real Projects',
    description: 'A portfolio employers can trust.',
    detail:
      'Students build proof of work they can explain and demonstrate in interviews, not just collect certificates.',
    Icon: LayersIcon,
  },
  {
    index: '03',
    title: 'Placement Support',
    description: 'From interview prep to your first offer.',
    detail:
      'Career guidance covers mapping a direction, resume and portfolio storytelling, interview practice, and offer support.',
    Icon: BriefcaseIcon,
  },
]

export function ServicesPage() {
  useEffect(() => {
    document.title = 'Services — Placement Training at Colleges — Yuvexa'
  }, [])

  return (
    <>
      <div className="page info-page services-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell info-main">
          <section className="info-hero" aria-labelledby="services-title">
            <div className="info-hero__copy">
              <p className="page-kicker">Services&nbsp; ·&nbsp; Placement training at colleges</p>

              <h1 className="info-title" id="services-title">
                <span>Placement training</span>
                <em>at colleges.</em>
              </h1>

              <p className="info-description">
                Yuvexa brings placement-focused training to colleges—helping students
                learn in-demand skills, build real projects, and get placement support
                from first interview to first offer.
              </p>

              <div className="info-ctas">
                <a className="button button--dark" href="#contact">
                  Start a conversation
                  <ArrowRight className="button__arrow" />
                </a>
                <Link className="button button--outline" href="/courses#catalog">
                  Explore Programs
                </Link>
              </div>
            </div>

            <aside className="info-panel" aria-label="Career guidance steps">
              <header className="info-panel__head">
                <div>
                  <p className="info-panel__label">Career guidance</p>
                  <h2 className="info-panel__title">From learning to earning.</h2>
                </div>
                <p className="info-panel__count">
                  <span className="info-panel__count-num">04</span>
                  <span className="info-panel__count-label">Steps</span>
                </p>
              </header>

              <ol className="step-list">
                {steps.map((step) => (
                  <li className="step-list__item" key={step.number}>
                    <span className="step-list__num">{step.number}</span>
                    <div>
                      <p className="step-list__title">{step.title}</p>
                      <p className="step-list__copy">{step.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="info-panel__foot">
                Every student&rsquo;s path is different. Our career mentors help you
                choose a direction, tell your story well, and walk into interviews
                prepared.
              </p>
            </aside>

            <div className="info-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="info-section" aria-labelledby="services-pillars-title">
            <header className="info-section__head">
              <div>
                <p className="info-kicker">What we do</p>
                <h2 className="info-section__title" id="services-pillars-title">
                  Training that connects <em>learning to placement.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                Placement training at colleges is built around three connected pillars:
                job-ready skills, real projects, and support from first interview to
                first offer.
              </p>
            </header>

            <div className="pillar-grid">
              {pillars.map(({ index, title, description, detail, Icon }) => (
                <article className="pillar-card" key={title}>
                  <div className="pillar-card__top">
                    <div className="pillar-card__icon">
                      <Icon />
                    </div>
                    <span className="pillar-card__index">{index}</span>
                  </div>

                  <h3>{title}</h3>
                  <p className="pillar-card__lead">{description}</p>
                  <p className="pillar-card__detail">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="info-section" aria-labelledby="services-coming-title">
            <div className="coming-band">
              <div className="coming-band__copy">
                <span className="coming-band__badge">Coming soon</span>
                <h2 id="services-coming-title">
                  Full programme details are <em>on the way.</em>
                </h2>
                <p>
                  We&rsquo;re preparing a complete overview of the college
                  placement-training programme. Until it&rsquo;s ready, get in touch to
                  talk about bringing Yuvexa to your campus.
                </p>
              </div>

              <div className="coming-band__actions">
                <a className="button button--dark" href="#contact">
                  Contact Us
                  <ArrowRight className="button__arrow" />
                </a>
                <Link className="button button--outline" href="/courses">
                  Explore Courses
                </Link>
              </div>
            </div>
          </section>

          <div className="page-closing info-closing">
            <p>Ready to start learning?</p>
            <Link
              className="button button--dark page-closing__button"
              href="/signup"
            >
              Start Learning
              <ArrowRight className="button__arrow" />
            </Link>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} variant="page" />
    </>
  )
}
