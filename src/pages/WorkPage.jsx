import { useEffect } from 'react'
import { ArrowRight } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { Link } from '../router'
import './InfoPages.css'

const storyThemes = [
  {
    number: '01',
    title: 'Learning journeys',
    copy: 'How students choose a career domain, learn in-demand skills, and keep momentum from first lesson to first offer.',
  },
  {
    number: '02',
    title: 'Projects & proof',
    copy: 'The real projects students build, the problems they solve, and how that work becomes a portfolio they can stand behind.',
  },
  {
    number: '03',
    title: 'Placement experiences',
    copy: 'What career guidance looks like in practice—from interview preparation and honest feedback to offer support.',
  },
]

export function WorkPage() {
  useEffect(() => {
    document.title = 'Work — Testimonials — Yuvexa'
  }, [])

  return (
    <>
      <div className="page info-page work-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell info-main">
          <section className="info-hero" aria-labelledby="work-title">
            <div className="info-hero__copy">
              <p className="page-kicker">Work&nbsp; ·&nbsp; Testimonials</p>

              <h1 className="info-title" id="work-title">
                <span>Real stories,</span>
                <em>in their own words.</em>
              </h1>

              <p className="info-description">
                This is where students and mentors will share their experience with
                Yuvexa—what they learned, what they built, and where they went next.
              </p>

              <div className="info-ctas">
                <Link className="button button--dark" href="/courses">
                  Explore Courses
                  <ArrowRight className="button__arrow" />
                </Link>
                <a className="button button--outline" href="#contact">
                  Talk to Us
                </a>
              </div>
            </div>

            <aside
              className="info-panel work-soon-card"
              aria-label="Testimonials coming soon"
            >
              <div className="work-soon-card__quote" aria-hidden="true">
                &ldquo;
              </div>
              <span className="work-soon-card__badge">Coming soon</span>
              <h2>Testimonials are on their way.</h2>
              <p>
                We&rsquo;re gathering real stories from students and mentors to share
                here. Check back soon to read their experiences in their own words.
              </p>
              <ul className="work-soon-card__tags">
                <li>Student stories</li>
                <li>Projects &amp; proof</li>
                <li>Placement experiences</li>
              </ul>
            </aside>

            <div className="info-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="info-section" aria-labelledby="work-themes-title">
            <header className="info-section__head">
              <div>
                <p className="info-kicker">Coming soon</p>
                <h2 className="info-section__title" id="work-themes-title">
                  Stories worth <em>waiting for.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                When testimonials go live, they&rsquo;ll be grouped around the three
                parts of the Yuvexa journey—learning, building, and getting placed.
              </p>
            </header>

            <div className="story-grid">
              {storyThemes.map((story) => (
                <article className="story-card" key={story.number}>
                  <span className="story-card__num">{story.number}</span>
                  <h3>{story.title}</h3>
                  <p>{story.copy}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="page-closing info-closing">
            <p>Have a Yuvexa story to share?</p>
            <a
              className="button button--dark page-closing__button"
              href="mailto:chiragshetty@yuvexa.co.in?subject=My%20Yuvexa%20story"
            >
              Share your story
              <ArrowRight className="button__arrow" />
            </a>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} variant="page" />
    </>
  )
}
