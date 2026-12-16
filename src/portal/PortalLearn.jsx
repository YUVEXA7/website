import { useEffect, useRef } from 'react'
import { ArrowRight } from '../components/Icons'
import {
  getModuleAim,
  getModuleProject,
  getPortalCourse,
  getPracticeBrief,
  getStudyNote,
} from '../data/portal'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link, useLocation } from '../router'
import { toggleModuleComplete } from './store'
import { getCourseProgress } from './progress'
import { CheckIcon, ChevronLeftIcon, LockIcon } from './icons'
import { PortalMissing } from './PortalMissing'

function readModuleIndex(value, total) {
  const parsed = Number.parseInt(value ?? '', 10)
  if (!Number.isFinite(parsed) || parsed < 0 || parsed >= total) return 0
  return parsed
}

export function PortalLearn({ student, slug }) {
  const course = getPortalCourse(slug)
  const location = useLocation()
  const articleRef = useRef(null)
  const isFirstRender = useRef(true)
  const purchase = student.purchases.find((item) => item.slug === slug)

  usePageTitle(
    course ? `${course.title} — Study desk — Yuvexa` : 'Course not found — Yuvexa',
  )

  const requested = new URLSearchParams(location.search).get('module')
  const activeIndex = course ? readModuleIndex(requested, course.modules.length) : 0

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    articleRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [activeIndex])

  if (!course) {
    return <PortalMissing title="We could not find that course in the library." />
  }

  if (!purchase) {
    return (
      <div className="portal-page learn-page">
        <Link className="portal-back" href={`/portal/courses/${course.slug}`}>
          ← Course overview
        </Link>

        <section className="learn-locked" aria-labelledby="learn-locked-title">
          <span className="learn-locked__icon">
            <LockIcon />
          </span>
          <p className="portal-kicker">
            <span>Study desk</span>
            <span>Enrollment required</span>
          </p>
          <h1 className="portal-title" id="learn-locked-title">
            This desk opens
            <em>when you enroll.</em>
          </h1>
          <p className="portal-intro">
            The full curriculum, study notes, practice briefs, and progress
            tracking for {course.title} unlock with course access.
          </p>
          <div className="learn-locked__actions">
            <Link className="button button--dark" href={`/portal/courses/${course.slug}`}>
              View the course & enroll
              <ArrowRight className="button__arrow" />
            </Link>
            <Link className="button button--outline" href="/portal/courses">
              Back to the library
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const progress = getCourseProgress(student, course)
  const module = course.modules[activeIndex]
  const isComplete = progress.completedSet.has(module.index)
  const previousModule = course.modules[activeIndex - 1]
  const nextModule = course.modules[activeIndex + 1]
  const allComplete = progress.completed === progress.total

  return (
    <div className="portal-page learn-page">
      <Link className="portal-back" href="/portal/materials">
        ← Study shelf
      </Link>

      <header className="learn-head">
        <div className="learn-head__copy">
          <p className="portal-kicker">
            <span>Study desk</span>
            <span>{course.badge}</span>
          </p>
          <h1 className="learn-head__title">{course.title}</h1>
        </div>

        <div className="learn-head__progress">
          <span className="learn-head__count">
            {String(progress.completed).padStart(2, '0')} /{' '}
            {String(progress.total).padStart(2, '0')} modules
          </span>
          <div
            className="learn-progress"
            role="progressbar"
            aria-label={`${course.title} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percent}
          >
            <span style={{ width: `${progress.percent}%` }} />
          </div>
          <span className="learn-head__percent">{progress.percent}%</span>
        </div>
      </header>

      <div className="learn-layout">
        <aside className="learn-index" aria-label="Curriculum modules">
          <header className="learn-index__head">
            <p>Curriculum</p>
            <span>{String(course.modules.length).padStart(2, '0')} modules</span>
          </header>

          <ol className="learn-index__list">
            {course.modules.map((item) => {
              const active = item.index === module.index
              const complete = progress.completedSet.has(item.index)
              return (
                <li key={item.topic}>
                  <Link
                    className={[
                      'learn-index__item',
                      active ? 'is-active' : '',
                      complete ? 'is-complete' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    href={`/portal/learn/${course.slug}?module=${item.index}`}
                    aria-current={active ? 'step' : undefined}
                  >
                    <span className="learn-index__num">{item.number}</span>
                    <span className="learn-index__topic">{item.topic}</span>
                    <span className="learn-index__state" aria-hidden="true">
                      {complete ? <CheckIcon /> : null}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>

          <Link className="learn-index__course" href={`/portal/courses/${course.slug}`}>
            Course overview
            <ArrowRight />
          </Link>
        </aside>

        <article className="learn-article" ref={articleRef} aria-labelledby="module-title">
          <header className="learn-module">
            <span className="learn-module__num" aria-hidden="true">
              {module.number}
            </span>
            <div className="learn-module__copy">
              <p className="learn-module__label">
                Module {module.number} of {String(course.modules.length).padStart(2, '0')}
              </p>
              <h2 id="module-title">{module.topic}</h2>
              <p className="learn-module__aim">{getModuleAim(course, module)}</p>
            </div>
            {isComplete && (
              <span className="learn-module__stamp">
                <CheckIcon />
                Complete
              </span>
            )}
          </header>

          <section className="learn-block" aria-labelledby="note-title">
            <header className="learn-block__head">
              <span>01</span>
              <h3 id="note-title">Study note</h3>
            </header>
            <ul className="learn-notes">
              {getStudyNote(course, module).map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          <section className="learn-block" aria-labelledby="practice-title">
            <header className="learn-block__head">
              <span>02</span>
              <h3 id="practice-title">Practice brief</h3>
            </header>
            <ol className="learn-practice">
              {getPracticeBrief(course, module).map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="learn-block learn-block--project" aria-labelledby="project-title">
            <header className="learn-block__head">
              <span>03</span>
              <h3 id="project-title">Turn it into proof</h3>
            </header>
            <p className="learn-project">{getModuleProject(course, module)}</p>
          </section>

          <div className={`learn-complete${isComplete ? ' is-complete' : ''}`}>
            <div className="learn-complete__copy">
              <p>{isComplete ? 'Module complete' : 'Finished this module?'}</p>
              <span>
                {isComplete
                  ? 'Your progress is saved in this studio.'
                  : 'Mark it complete when you can explain the idea without notes.'}
              </span>
            </div>
            <button
              className="learn-complete__button"
              type="button"
              onClick={() => toggleModuleComplete(course.slug, module.index)}
              aria-pressed={isComplete}
            >
              <CheckIcon />
              {isComplete ? 'Completed' : 'Mark complete'}
            </button>
          </div>

          {allComplete && (
            <div className="learn-finished">
              <p className="portal-kicker">
                <span>Curriculum complete</span>
                <span>{String(course.modules.length).padStart(2, '0')} / {String(course.modules.length).padStart(2, '0')}</span>
              </p>
              <h3>
                Every module checked.
                <em>Now show the work.</em>
              </h3>
              <p>
                Turn the practice briefs into a portfolio artifact, then talk to a
                mentor about the next step.
              </p>
              <Link className="button button--light" href="/#contact">
                Talk to a mentor
                <ArrowRight className="button__arrow" />
              </Link>
            </div>
          )}

          <nav className="learn-pager" aria-label="Module navigation">
            {previousModule ? (
              <Link
                className="learn-pager__link learn-pager__link--prev"
                href={`/portal/learn/${course.slug}?module=${previousModule.index}`}
              >
                <ChevronLeftIcon />
                <span>
                  <small>Previous</small>
                  {previousModule.topic}
                </span>
              </Link>
            ) : (
              <span className="learn-pager__placeholder" />
            )}

            {nextModule ? (
              <Link
                className="learn-pager__link learn-pager__link--next"
                href={`/portal/learn/${course.slug}?module=${nextModule.index}`}
              >
                <span>
                  <small>Next module</small>
                  {nextModule.topic}
                </span>
                <ArrowRight />
              </Link>
            ) : (
              <Link className="learn-pager__link learn-pager__link--next" href="/portal/materials">
                <span>
                  <small>Back to</small>
                  Study shelf
                </span>
                <ArrowRight />
              </Link>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}
