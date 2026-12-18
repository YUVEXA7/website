import { useEffect } from 'react'
import { ArrowRight } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { Link } from '../router'
import './InfoPages.css'

const values = [
  {
    number: '01',
    title: 'Clarity',
    copy: 'We show students exactly what to learn, why it matters, and what comes next.',
  },
  {
    number: '02',
    title: 'Craft',
    copy: 'We teach through real work, so skills are practiced, not just watched.',
  },
  {
    number: '03',
    title: 'Momentum',
    copy: 'We keep learners moving—from first lesson to first offer.',
  },
]

const path = [
  {
    step: 'Today',
    title: 'Teach the skills.',
    copy: 'Give every student a clear, practical path into an in-demand role.',
  },
  {
    step: 'Next',
    title: 'Prove the skills.',
    copy: 'Help them build projects and experience employers can actually see.',
  },
  {
    step: 'Beyond',
    title: 'Open the doors.',
    copy: 'Support every learner through interviews, referrals, and their first offer.',
  },
]

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — Yuvexa'
  }, [])

  return (
    <>
      <div className="page info-page about-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell info-main">
          <section className="info-hero" aria-labelledby="about-title">
            <div className="info-hero__copy">
              <p className="page-kicker">About Yuvexa</p>

              <h1 className="info-title" id="about-title">
                <span>A world where</span>
                <span>talent meets</span>
                <em>opportunity.</em>
              </h1>

              <p className="info-description">
                We imagine a future where a student&rsquo;s background doesn&rsquo;t
                decide their future—where the right skills, real experience, and the
                right support can open doors anywhere.
              </p>

              <div className="info-ctas">
                <Link className="button button--dark" href="/signup">
                  Start Learning
                  <ArrowRight className="button__arrow" />
                </Link>
                <Link className="button button--outline" href="/courses#catalog">
                  Explore Programs
                </Link>
              </div>
            </div>

            <aside className="info-panel belief-card" aria-label="The belief">
              <p className="info-panel__label">The belief</p>
              <blockquote>
                The next generation of talent won&rsquo;t be defined by where they start.
                They&rsquo;ll be defined by what they can <strong>prove</strong>.
              </blockquote>
              <p className="belief-card__note">
                That&rsquo;s the standard we build every program around—skills students
                can demonstrate and employers can trust.
              </p>
            </aside>

            <div className="info-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="info-section" aria-labelledby="about-values-title">
            <header className="info-section__head">
              <div>
                <p className="info-kicker">What we value</p>
                <h2 className="info-section__title" id="about-values-title">
                  How we <em>work.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                Three ideas shape every Yuvexa program—how we teach, what students build,
                and how we support them along the way.
              </p>
            </header>

            <div className="value-grid">
              {values.map((value) => (
                <article className="value-card" key={value.number}>
                  <span className="value-card__number">{value.number}</span>
                  <h3>{value.title}</h3>
                  <p>{value.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="info-section" aria-labelledby="about-path-title">
            <div className="path-band">
              <div className="path-band__head">
                <div>
                  <p className="path-band__kicker">Where we&rsquo;re going</p>
                  <h2 id="about-path-title">A longer view.</h2>
                </div>
              </div>

              <div className="path-band__grid">
                {path.map((item) => (
                  <article className="path-band__item" key={item.step}>
                    <span className="path-band__step">{item.step}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <div className="page-closing info-closing">
            <p>Your next chapter starts here.</p>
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
