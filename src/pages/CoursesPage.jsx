import { useEffect } from 'react'
import { ArrowRight, SparkleIcon } from '../components/Icons'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { courses } from '../data/courses'
import './CoursesPage.css'

export function CoursesPage() {
  useEffect(() => {
    document.title = 'Specialized Career Domains & Courses — Yuvexa'
  }, [])

  return (
    <>
      <div className="page courses-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell courses-main">
          <section className="courses-hero" aria-labelledby="courses-hero-title">
            <div className="courses-hero__copy">
              <div className="eyebrow-pill">
                <SparkleIcon className="eyebrow-pill__icon" />
                <span>Specialized career domains</span>
              </div>

              <h1 className="courses-hero__title" id="courses-hero-title">
                <span>Find your domain.</span>
                <em>Build your proof.</em>
              </h1>

              <p className="courses-hero__description">
                Explore six specialized career domains. See the curriculum topics,
                practical components, and potential roles for each one.
              </p>

              <div className="courses-hero__ctas">
                <a className="button button--dark" href="#catalog">
                  Explore the catalog
                  <ArrowRight className="button__arrow" />
                </a>
                <a className="button button--outline" href="#contact">
                  Talk to a mentor
                </a>
              </div>
            </div>

            <aside className="courses-index" aria-label="Career domains">
              <div className="courses-index__head">
                <p className="courses-index__label">Catalog index</p>
                <span className="courses-index__count">06 domains</span>
              </div>

              <ol className="courses-index__list">
                {courses.map((course) => (
                  <li key={course.slug}>
                    <a href={`#${course.slug}`}>
                      <span className="courses-index__number">{course.number}</span>
                      <span className="courses-index__name">{course.title}</span>
                      <ArrowRight className="courses-index__arrow" />
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="courses-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="catalog" id="catalog" aria-labelledby="catalog-title">
            <header className="catalog__head">
              <div>
                <p className="catalog__kicker">Course catalog</p>

                <h2 className="catalog__title" id="catalog-title">
                  <span>Six specialized</span>
                  <em>career domains.</em>
                </h2>
              </div>

              <p className="catalog__aside">
                Each domain lists the curriculum topics to learn, the practical components
                to work through, and the roles it can point toward.
              </p>
            </header>

            <div className="catalog__list">
              {courses.map((course, index) => (
                <article
                  className={`domain${index % 2 === 1 ? ' domain--flip' : ''}`}
                  id={course.slug}
                  key={course.slug}
                  aria-labelledby={`${course.slug}-title`}
                >
                  <div className="domain__media">
                    <div className="domain__frame">
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        width="960"
                        height="720"
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                      <span className="domain__number">{course.number}</span>
                      <span className="domain__badge">{course.badge}</span>
                    </div>
                  </div>

                  <div className="domain__content">
                    <p className="domain__kicker">Career domain {course.number}</p>

                    <h3 className="domain__title" id={`${course.slug}-title`}>
                      {course.title}
                    </h3>

                    <p className="domain__intro">{course.intro}</p>

                    <div className="domain__details">
                      <div className="domain__block">
                        <h4 className="domain__list-title">
                          {course.topicsLabel}
                          <span>{String(course.topics.length).padStart(2, '0')}</span>
                        </h4>
                        <ul className="domain__topics">
                          {course.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>

                      {course.roles.length > 0 && (
                        <div className="domain__block">
                          <h4 className="domain__list-title">
                            {course.rolesLabel}
                            <span>{String(course.roles.length).padStart(2, '0')}</span>
                          </h4>
                          <ul className="domain__roles">
                            {course.roles.map((role) => (
                              <li key={role}>{role}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {course.projects && course.projects.length > 0 && (
                        <div className="domain__block">
                          <h4 className="domain__list-title">
                            {course.projectsLabel}
                            <span>{String(course.projects.length).padStart(2, '0')}</span>
                          </h4>
                          <ul className="domain__topics domain__topics--projects">
                            {course.projects.map((project) => (
                              <li key={project}>{project}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {course.note && <p className="domain__note">{course.note}</p>}

                    <a className="domain__link" href="#contact">
                      Ask about this domain
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="page-closing courses-closing">
            <p>Not sure which domain fits? Let&apos;s find your path.</p>
            <a className="button button--dark page-closing__button" href="#contact">
              Talk to a mentor
              <ArrowRight className="button__arrow" />
            </a>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} />
    </>
  )
}
