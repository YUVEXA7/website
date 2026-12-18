import { useEffect } from 'react'
import { ArrowRight } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { courses } from '../data/courses'
import { Link } from '../router'
import './InfoPages.css'

// Project focus is drawn from each course's existing curriculum topics and
// practical project examples. Nothing here is an invented outcome or metric.
const projectFocus = {
  'generative-ai-llm-engineering': ['RAG', 'LLM APIs', 'Vector Databases'],
  'ai-engineering': ['Model Integration', 'Backend Development', 'Deployment'],
  'data-analytics-business-intelligence': [
    'Sales performance dashboard',
    'Customer retention analysis',
    'Supply chain analytics',
  ],
  'cybersecurity-ethical-hacking': [
    'Web Application Security',
    'Vulnerability Assessment & Penetration Testing (VAPT)',
    'Security Operations Center (SOC)',
  ],
  'ai-powered-digital-marketing-growth': [
    'SEO & GEO',
    'Performance Marketing',
    'Marketing Analytics',
  ],
  'embedded-systems': [
    'Arduino & ESP32',
    'RTOS Fundamentals',
    'Hardware-Software Integration',
  ],
}

const analyticsCourse = courses.find(
  (course) => course.slug === 'data-analytics-business-intelligence',
)

export function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Build Work You Can Show — Yuvexa'
  }, [])

  return (
    <>
      <div className="page info-page projects-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell info-main">
          <section className="info-hero" aria-labelledby="projects-title">
            <div className="info-hero__copy">
              <p className="page-kicker">Projects&nbsp; ·&nbsp; Proof of work</p>

              <h1 className="info-title" id="projects-title">
                <span>Build work</span>
                <em>you can show.</em>
              </h1>

              <p className="info-description">
                Real projects turn skills into proof. Explore the practical work inside
                Yuvexa&rsquo;s career domains—the kind of portfolio pieces you can walk an
                interviewer through.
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

            <aside className="info-panel" aria-label="Practical project examples">
              <header className="info-panel__head">
                <div>
                  <p className="info-panel__label">Practical project examples</p>
                  <h2 className="info-panel__title">
                    Data Analytics &amp; Business Intelligence
                  </h2>
                </div>
                <p className="info-panel__count">
                  <span className="info-panel__count-num">06</span>
                  <span className="info-panel__count-label">Projects</span>
                </p>
              </header>

              <ol className="proof-list">
                {analyticsCourse.projects.map((project, index) => (
                  <li className="proof-list__item" key={project}>
                    <span className="proof-list__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="proof-list__name">{project}</span>
                  </li>
                ))}
              </ol>

              <p className="info-panel__foot">
                From the Data Analytics &amp; Business Intelligence curriculum.
              </p>
            </aside>

            <div className="info-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="info-section" aria-labelledby="projects-domains-title">
            <header className="info-section__head">
              <div>
                <p className="info-kicker">Across the domains</p>
                <h2 className="info-section__title" id="projects-domains-title">
                  Proof of work, <em>by domain.</em>
                </h2>
              </div>

              <p className="info-section__aside">
                Start with the Data Analytics project examples above, then explore the
                topics each Yuvexa career domain builds on—so you can find the area that
                fits where you want to go.
              </p>
            </header>

            <div className="project-grid">
              {courses.map((course) => {
                const hasExamples = Boolean(course.projects?.length)
                const focus = hasExamples
                  ? course.projects.slice(0, 3)
                  : projectFocus[course.slug]
                const focusLabel = hasExamples
                  ? course.projectsLabel || 'Practical project examples'
                  : 'Topics applied in projects'
                const moreCount = hasExamples ? course.projects.length - 3 : 0

                return (
                  <article className="project-card" key={course.slug}>
                    <Link
                      className="project-card__media"
                      href={`/courses#${course.slug}`}
                      aria-label={`View the ${course.title} curriculum`}
                    >
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        width="960"
                        height="720"
                        loading="lazy"
                      />
                      <span className="project-card__number">{course.number}</span>
                      <span className="project-card__badge">{course.badge}</span>
                    </Link>

                    <div className="project-card__body">
                      <p className="project-card__meta">{course.meta}</p>

                      <h3 className="project-card__title">
                        <Link href={`/courses#${course.slug}`}>{course.title}</Link>
                      </h3>

                      <p className="project-card__copy">{course.summary}</p>

                      <div className="project-card__focus">
                        <p className="project-card__focus-label">{focusLabel}</p>
                        <ul className="project-card__focus-list">
                          {focus.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {moreCount > 0 && (
                          <p className="project-card__focus-more">
                            +{moreCount} more project examples in the curriculum.
                          </p>
                        )}
                      </div>

                      <Link
                        className="project-card__link"
                        href={`/courses#${course.slug}`}
                      >
                        See the curriculum
                        <ArrowRight />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            <figure className="info-quote">
              <p className="info-kicker">Why projects</p>
              <blockquote>&ldquo;{analyticsCourse.note}&rdquo;</blockquote>
              <figcaption>
                Yuvexa curriculum · Data Analytics &amp; Business Intelligence
              </figcaption>
            </figure>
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
