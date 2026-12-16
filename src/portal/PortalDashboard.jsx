import { ArrowRight } from '../components/Icons'
import { formatInr, portalCourses } from '../data/portal'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from '../router'
import { getStudioSummary } from './progress'
import { ShelfIcon } from './icons'

function daypart() {
  const hour = new Date().getHours()
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  return 'evening'
}

const today = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date())

function ProgressBar({ value, label }) {
  return (
    <span
      className="portal-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span className="portal-progress__fill" style={{ width: `${value}%` }} />
    </span>
  )
}

export function PortalDashboard({ student }) {
  usePageTitle('Your student studio — Yuvexa')

  const { owned, summaries, active, totalModules, completedModules } =
    getStudioSummary(student)
  const firstName = student.name.trim().split(/\s+/)[0] || 'Student'
  const ownedSlugs = new Set(owned.map((course) => course.slug))
  const recommended = portalCourses
    .filter((course) => !ownedSlugs.has(course.slug))
    .slice(0, 3)

  const materialCards = [
    {
      label: 'Curriculum maps',
      value: owned.length,
      note: 'One map for every domain in your studio.',
    },
    {
      label: 'Study notes',
      value: totalModules,
      note: 'A focused note for every unlocked module.',
    },
    {
      label: 'Practice briefs',
      value: totalModules,
      note: 'Short exercises that turn study into proof.',
    },
  ]

  return (
    <div className="portal-page dash-page">
      <header className="dash-head">
        <div className="dash-head__copy">
          <p className="portal-kicker">
            <span>Student studio</span>
            <span>{today}</span>
          </p>

          <h1 className="dash-title">
            Good {daypart()}, {firstName}.
            <em>{owned.length ? 'Keep the work moving.' : 'Your studio is ready.'}</em>
          </h1>
        </div>

        <div className="dash-head__seal" aria-hidden="true">
          <span>YX</span>
          <small>Student</small>
        </div>
      </header>

      <div className="dash-metrics">
        <div className="dash-metric">
          <span className="dash-metric__label">Courses in studio</span>
          <strong>{String(owned.length).padStart(2, '0')}</strong>
        </div>
        <div className="dash-metric">
          <span className="dash-metric__label">Modules complete</span>
          <strong>
            {String(completedModules).padStart(2, '0')}
            <small>/{String(totalModules).padStart(2, '0')}</small>
          </strong>
        </div>
        <div className="dash-metric">
          <span className="dash-metric__label">Next up</span>
          <strong className="dash-metric__text">
            {active ? `Module ${active.progress.nextModule.number}` : 'Choose a domain'}
          </strong>
        </div>
      </div>

      {active ? (
        <section className="dash-continue" aria-labelledby="continue-title">
          <div className="dash-continue__copy">
            <p className="dash-continue__label">Continue where you left off</p>
            <p className="dash-continue__course">
              {active.course.number} / {active.course.badge}
            </p>
            <h2 id="continue-title">{active.course.title}</h2>
            <p className="dash-continue__module">
              Module {active.progress.nextModule.number}
              <span>{active.progress.nextModule.topic}</span>
            </p>

            <div className="dash-continue__progress">
              <ProgressBar
                value={active.progress.percent}
                label={`${active.course.title} progress`}
              />
              <span>{active.progress.percent}%</span>
            </div>

            <Link
              className="button button--light dash-continue__button"
              href={`/portal/learn/${active.course.slug}?module=${active.progress.nextModule.index}`}
            >
              Open study desk
              <ArrowRight className="button__arrow" />
            </Link>
          </div>

          <div className="dash-continue__media" aria-hidden="true">
            <img src={active.course.image} alt="" />
            <span className="dash-continue__big-number">
              {String(active.progress.completed).padStart(2, '0')}
              <small>done</small>
            </span>
          </div>
        </section>
      ) : (
        <section className="dash-start" aria-labelledby="start-title">
          <div className="dash-start__copy">
            <p className="dash-continue__label">First move</p>
            <h2 id="start-title">
              Choose the work
              <em>you want to be known for.</em>
            </h2>
            <p>
              Your courses, study notes, and progress will live here. Start with
              one domain and build from there.
            </p>
            <Link className="button button--light" href="/portal/courses">
              Browse the course library
              <ArrowRight className="button__arrow" />
            </Link>
          </div>

          <ol className="dash-start__steps">
            <li>
              <span>01</span>
              Choose a domain
            </li>
            <li>
              <span>02</span>
              Enroll in the course
            </li>
            <li>
              <span>03</span>
              Open your study desk
            </li>
          </ol>
        </section>
      )}

      <div className="dash-columns">
        <section className="dash-block" aria-labelledby="your-courses-title">
          <header className="portal-section-head">
            <p>Your courses</p>
            <Link href="/portal/courses">Browse library →</Link>
          </header>

          {summaries.length > 0 ? (
            <ul className="dash-course-list">
              {summaries.map(({ course, progress }) => (
                <li key={course.slug}>
                  <Link className="dash-course" href={`/portal/learn/${course.slug}`}>
                    <span className="dash-course__num">{course.number}</span>
                    <span className="dash-course__copy">
                      <span className="dash-course__badge">{course.badge}</span>
                      <strong>{course.title}</strong>
                      <span className="dash-course__meta">
                        {progress.completed} of {progress.total} modules ·{' '}
                        {progress.percent}%
                      </span>
                    </span>
                    <span className="dash-course__progress">
                      <ProgressBar
                        value={progress.percent}
                        label={`${course.title} progress`}
                      />
                    </span>
                    <ArrowRight className="dash-course__arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="dash-empty">
              <p>No courses in your studio yet.</p>
              <Link href="/portal/courses">
                Find your first domain
                <ArrowRight />
              </Link>
            </div>
          )}
        </section>

        <aside className="dash-block dash-shelf" aria-labelledby="shelf-title">
          <header className="portal-section-head">
            <p id="shelf-title">Study shelf</p>
            <Link href="/portal/materials">Open shelf →</Link>
          </header>

          {owned.length > 0 ? (
            <div className="dash-shelf__list">
              {materialCards.map((card) => (
                <Link className="dash-shelf__item" href="/portal/materials" key={card.label}>
                  <span className="dash-shelf__icon">
                    <ShelfIcon />
                  </span>
                  <span className="dash-shelf__copy">
                    <span>{card.label}</span>
                    <strong>{String(card.value).padStart(2, '0')}</strong>
                    <small>{card.note}</small>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="dash-shelf__empty">
              <ShelfIcon />
              <p>Your shelf fills up when you enroll in your first course.</p>
              <Link href="/portal/courses">Browse the library</Link>
            </div>
          )}
        </aside>
      </div>

      {recommended.length > 0 && (
        <section className="dash-recommend" aria-labelledby="recommended-title">
          <header className="portal-section-head">
            <p id="recommended-title">Worth a look</p>
            <Link href="/portal/courses">All six domains →</Link>
          </header>

          <div className="dash-recommend__grid">
            {recommended.map((course) => (
              <Link
                className="dash-recommend__card"
                href={`/portal/courses/${course.slug}`}
                key={course.slug}
              >
                <span className="dash-recommend__media">
                  <img src={course.image} alt={course.imageAlt} loading="lazy" />
                  <span className="dash-recommend__num">{course.number}</span>
                </span>
                <span className="dash-recommend__body">
                  <span className="dash-recommend__badge">{course.badge}</span>
                  <strong>{course.title}</strong>
                  <span className="dash-recommend__foot">
                    <span>{formatInr(course.feeInr)}</span>
                    <ArrowRight />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <aside className="dash-mentor">
        <p>Not sure which domain fits?</p>
        <Link href="/#contact">
          Talk to a mentor
          <ArrowRight />
        </Link>
      </aside>
    </div>
  )
}
