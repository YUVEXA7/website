import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PageBackground } from '../components/PageBackground'
import { SiteHeader } from '../components/SiteHeader'
import { BrandMark } from '../components/BrandLogo'
import { ArrowRight } from '../components/Icons'
import './VisionPage.css'

const principles = [
  {
    number: '01',
    title: 'Human by default',
    copy: 'We start with the people who will use what we make. Every decision has to earn its place.',
  },
  {
    number: '02',
    title: 'Momentum over perfection',
    copy: 'Clarity creates speed. We ship, learn, and compound progress instead of waiting for certainty.',
  },
  {
    number: '03',
    title: 'Built to outlast',
    copy: 'We design systems and products that stay useful long after launch day.',
  },
]

const path = [
  {
    step: 'Today',
    title: 'Partner deeply.',
    copy: 'Embed with ambitious teams and treat their outcomes as our own.',
  },
  {
    step: 'Next',
    title: 'Build capability.',
    copy: 'Leave every partner with the systems, skills, and momentum to keep moving.',
  },
  {
    step: 'Beyond',
    title: 'Move industries.',
    copy: 'Turn what we learn into products that make the next wave of building easier.',
  },
]

function VisionVisual() {
  return (
    <div className="vision-visual" aria-hidden="true">
      <span className="vision-visual__glow" />
      <span className="vision-visual__orbit vision-visual__orbit--one" />
      <span className="vision-visual__orbit vision-visual__orbit--two" />
      <span className="vision-visual__dot vision-visual__dot--one" />
      <span className="vision-visual__dot vision-visual__dot--two" />
      <span className="vision-visual__dot vision-visual__dot--three" />

      <div className="vision-visual__tile">
        <span className="vision-visual__tile-glow" />
        <BrandMark className="vision-visual__mark" />
      </div>

      <span className="vision-visual__label vision-visual__label--clarity">Clarity</span>
      <span className="vision-visual__label vision-visual__label--craft">Craft</span>
      <span className="vision-visual__label vision-visual__label--momentum">Momentum</span>
    </div>
  )
}

export function VisionPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Our Vision — Yuvexa'

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <div className="page vision-page" id="top">
      <PageBackground />
      <SiteHeader />

      <main className="shell vision-main">
        <section className="vision-hero" aria-labelledby="vision-title">
          <div className="vision-hero__copy">
            <p className="vision-kicker">Our vision</p>

            <h1 className="vision-title" id="vision-title">
              <span>A world that</span>
              <span>moves forward,</span>
              <em>by design.</em>
            </h1>

            <p className="vision-description">
              We imagine a future where ambition doesn&apos;t get buried in complexity—where
              every team has the clarity, craft, and technology to turn a bold idea into
              something real.
            </p>

            <div className="vision-actions">
              <a className="button button--dark vision-button" href="/#contact">
                Start a conversation
                <ArrowRight className="button__arrow" />
              </a>
              <Link className="vision-back" to="/">
                Back to home
              </Link>
            </div>
          </div>

          <VisionVisual />
        </section>

        <section className="vision-manifesto">
          <p className="vision-section-label">01 — The belief</p>
          <div>
            <p className="vision-statement">
              The next great companies won&apos;t be defined by how much they build.
              They&apos;ll be defined by how <strong>clearly</strong> they build it.
            </p>
            <p className="vision-note">
              That&apos;s the standard we hold ourselves to—and the advantage we help our
              partners create.
            </p>
          </div>
        </section>

        <section className="vision-principles" aria-labelledby="principles-title">
          <div className="vision-section-head">
            <p className="vision-section-label">02 — What guides us</p>
            <h2 id="principles-title">Principles over playbooks.</h2>
          </div>

          <div className="vision-principles__grid">
            {principles.map((principle) => (
              <article className="principle" key={principle.number}>
                <span className="principle__number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="vision-path" aria-labelledby="path-title">
          <div className="vision-section-head">
            <p className="vision-section-label">03 — Where we&apos;re going</p>
            <h2 id="path-title">A longer view.</h2>
          </div>

          <div className="vision-path__grid">
            {path.map((item) => (
              <article className="vision-path__item" key={item.step}>
                <span className="vision-path__step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="vision-cta" aria-labelledby="vision-cta-title">
          <BrandMark className="vision-cta__mark" />
          <div>
            <p className="vision-section-label vision-section-label--light">The next chapter</p>
            <h2 id="vision-cta-title">Let&apos;s build what&apos;s next.</h2>
            <p>
              Bring us the problem that matters most. We&apos;ll bring the clarity to move it
              forward.
            </p>
          </div>
          <a className="button vision-cta__button" href="/#contact">
            Let&apos;s talk
            <ArrowRight className="button__arrow" />
          </a>
        </section>

        <footer className="vision-footer">
          <span>© 2026 Yuvexa</span>
          <span>Digital products for real-world impact.</span>
          <a href="#top">Back to top</a>
        </footer>
      </main>
    </div>
  )
}
