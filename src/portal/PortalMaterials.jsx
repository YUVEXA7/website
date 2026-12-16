import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from '../router'
import { getCourseProgress, getOwnedCourses } from './progress'
import { CheckIcon, ShelfIcon } from './icons'

function ShelfProgress({ value, label }) {
  return (
    <div
      className="shelf-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  )
}

export function PortalMaterials({ student }) {
  usePageTitle('Study shelf — Yuvexa student studio')

  const owned = getOwnedCourses(student)
  const summaries = owned.map((course) => ({
    course,
    progress: getCourseProgress(student, course),
  }))

  return (
    <div className="portal-page shelf-page">
      <header className="portal-page-head shelf-head">
        <div>
          <p className="portal-kicker">
            <span>Study shelf</span>
            <span>{String(owned.length).padStart(2, '0')} courses filed</span>
          </p>

          <h1 className="portal-title">
            Everything you&apos;ve unlocked,
            <em>arranged for the work.</em>
          </h1>

          <p className="portal-intro">
            Curriculum maps, study notes, practice briefs, and role paths—kept
            next to the courses they belong to.
          </p>
        </div>

        <span className="shelf-head__mark" aria-hidden="true">
          <ShelfIcon />
        </span>
      </header>

      {summaries.length === 0 ? (
        <section className="shelf-empty" aria-labelledby="shelf-empty-title">
          <div className="shelf-empty__copy">
            <p className="portal-kicker">
              <span>Empty shelf</span>
              <span>00 files</span>
            </p>
            <h2 id="shelf-empty-title">
              Your shelf fills up
              <em>when you enroll.</em>
            </h2>
            <p>
              Each course adds its full curriculum map, a study note and practice
              brief for every module, and the role paths the work can lead toward.
            </p>
            <Link className="button button--dark" href="/portal/courses">
              Browse the course library
              <ArrowRight className="button__arrow" />
            </Link>
          </div>

          <div className="shelf-empty__index">
            <div>
              <span>01</span>
              Curriculum maps
            </div>
            <div>
              <span>02</span>
              Study notes
            </div>
            <div>
              <span>03</span>
              Practice briefs
            </div>
            <div>
              <span>04</span>
              Role & project paths
            </div>
          </div>
        </section>
      ) : (
        <div className="shelf-stack">
          {summaries.map(({ course, progress }) => {
            const pathItems = course.roles.length
              ? course.roles
              : (course.projects ?? [])
            const pathLabel = course.roles.length ? 'Role map' : 'Project map'
            const pathCount = course.roles.length
              ? `${course.roles.length} role paths`
              : `${course.projects?.length ?? 0} project briefs`

            return (
              <section className="shelf-course" key={course.slug}>
                <header className="shelf-course__head">
                  <span className="shelf-course__num">{course.number}</span>

                  <div className="shelf-course__title">
                    <p>{course.badge}</p>
                    <h2>
                      <Link href={`/portal/courses/${course.slug}`}>{course.title}</Link>
                    </h2>
                  </div>

                  <div className="shelf-course__progress">
                    <span>
                      {progress.completed} / {progress.total} modules complete
                    </span>
                    <ShelfProgress
                      value={progress.percent}
                      label={`${course.title} progress`}
                    />
                  </div>
                </header>

                <div className="shelf-course__grid">
                  <div className="shelf-pack">
                    <p className="shelf-pack__label">Curriculum map</p>
                    <p className="shelf-pack__count">
                      {String(course.modules.length).padStart(2, '0')} modules
                    </p>

                    <ol className="shelf-module-list">
                      {course.modules.slice(0, 4).map((module) => (
                        <li key={module.topic}>
                          <Link
                            href={`/portal/learn/${course.slug}?module=${module.index}`}
                          >
                            <span>{module.number}</span>
                            {module.topic}
                          </Link>
                          {progress.completedSet.has(module.index) && (
                            <CheckIcon className="shelf-module-list__check" />
                          )}
                        </li>
                      ))}
                      {course.modules.length > 4 && (
                        <li className="shelf-module-list__more">
                          +{course.modules.length - 4} more in the study desk
                        </li>
                      )}
                    </ol>

                    <Link className="shelf-pack__link" href={`/portal/learn/${course.slug}`}>
                      Open all modules
                      <ArrowRight />
                    </Link>
                  </div>

                  <div className="shelf-pack">
                    <p className="shelf-pack__label">Study notes & practice</p>
                    <p className="shelf-pack__count">
                      {String(course.modules.length).padStart(2, '0')} notes ·{' '}
                      {String(course.modules.length).padStart(2, '0')} briefs
                    </p>
                    <p className="shelf-pack__note">
                      Each module pairs a short study note with a practice brief,
                      so the topic turns into something you can explain and show.
                    </p>
                    <Link className="shelf-pack__link" href={`/portal/learn/${course.slug}`}>
                      Open the study desk
                      <ArrowRight />
                    </Link>
                  </div>

                  <div className="shelf-pack">
                    <p className="shelf-pack__label">{pathLabel}</p>
                    <p className="shelf-pack__count">{pathCount}</p>

                    <ul className="shelf-path-list">
                      {pathItems.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <Link
                      className="shelf-pack__link"
                      href={`/portal/courses/${course.slug}#path`}
                    >
                      See the full path
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      )}

      <section className="shelf-references" aria-labelledby="shelf-references-title">
        <header>
          <p className="portal-kicker">
            <span>Outside the course</span>
            <span>Reference</span>
          </p>
          <h2 id="shelf-references-title">Keep the wider picture close.</h2>
        </header>

        <div className="shelf-references__links">
          <Link href="/blog">
            <span>Journal</span>
            <small>Read the latest notes</small>
            <ArrowRight />
          </Link>
          <Link href="/#career">
            <span>Career guidance</span>
            <small>See how the support works</small>
            <ArrowRight />
          </Link>
          <Link href="/#contact">
            <span>Talk to a mentor</span>
            <small>Ask about your next step</small>
            <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  )
}
