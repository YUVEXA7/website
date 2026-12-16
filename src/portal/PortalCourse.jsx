import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from '../components/Icons'
import { formatInr, getPortalCourse } from '../data/portal'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link } from '../router'
import { purchaseCourse } from './store'
import { getCourseProgress } from './progress'
import { CheckIcon, LockIcon, ArrowUpRightIcon } from './icons'
import { PortalMissing } from './PortalMissing'

export function PortalCourse({ student, slug }) {
  const course = getPortalCourse(slug)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const closeRef = useRef(null)
  const sheetRef = useRef(null)
  const triggerRef = useRef(null)
  const successRef = useRef(null)

  usePageTitle(
    course ? `${course.title} — Yuvexa student studio` : 'Course not found — Yuvexa',
  )

  useEffect(() => {
    if (confirmed) successRef.current?.focus()
  }, [confirmed])

  useEffect(() => {
    if (!checkoutOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const getFocusable = () =>
      sheetRef.current
        ? Array.from(
            sheetRef.current.querySelectorAll(
              'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((element) => element.offsetParent !== null)
        : []

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setCheckoutOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (!focusable.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      const trigger = triggerRef.current
      if (trigger?.isConnected) trigger.focus()
    }
  }, [checkoutOpen])

  if (!course) {
    return <PortalMissing title="We could not find that course in the library." />
  }

  const purchase = student.purchases.find((item) => item.slug === course.slug)
  const isOwned = Boolean(purchase)
  const progress = isOwned ? getCourseProgress(student, course) : null
  const pathCount = course.roles.length || course.projects?.length || 0
  const pathLabel = course.roles.length ? 'Role paths' : 'Projects'

  function openCheckout() {
    triggerRef.current = document.activeElement
    setCheckoutError('')
    setConfirmed(false)
    setCheckoutOpen(true)
  }

  function handleConfirm() {
    const result = purchaseCourse(course.slug, course.feeInr)

    if (result.error) {
      setCheckoutError(result.error)
      return
    }

    setConfirmed(true)
  }

  return (
    <div className="portal-page course-detail">
      <Link className="portal-back" href="/portal/courses">
        ← Course library
      </Link>

      <header className="course-hero">
        <div className="course-hero__copy">
          <p className="portal-kicker">
            <span>Career domain {course.number}</span>
            <span>{course.badge}</span>
          </p>

          <h1 className="portal-title course-hero__title">{course.title}</h1>

          <p className="course-hero__intro">{course.intro}</p>

          <ul className="portal-tags" aria-label="Skills covered">
            {course.cardTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <dl className="course-facts">
            <div>
              <dt>Modules</dt>
              <dd>{String(course.modules.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>{pathLabel}</dt>
              <dd>{String(pathCount).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Course fee</dt>
              <dd>{formatInr(course.feeInr)}</dd>
            </div>
          </dl>
        </div>

        <figure className="course-hero__media">
          <img src={course.image} alt={course.imageAlt} />
          <figcaption>
            <span>{course.number}</span>
            <span>{course.badge}</span>
          </figcaption>
        </figure>
      </header>

      <div className="course-body">
        <div className="course-body__content">
          <section className="course-section" id="curriculum" aria-labelledby="curriculum-title">
            <header className="course-section__head">
              <div>
                <p className="portal-kicker">
                  <span>Curriculum</span>
                  <span>{String(course.modules.length).padStart(2, '0')} modules</span>
                </p>
                <h2 id="curriculum-title">
                  The work,
                  <em>module by module.</em>
                </h2>
              </div>
              <p>
                Work through the topics in order or jump to the module that answers
                the question in front of you.
              </p>
            </header>

            <ol className="curriculum-list">
              {course.modules.map((module) => {
                const complete = progress?.completedSet.has(module.index)
                return (
                  <li className={`curriculum-row${complete ? ' is-complete' : ''}`} key={module.topic}>
                    <span className="curriculum-row__num">{module.number}</span>
                    <div className="curriculum-row__copy">
                      <h3>{module.topic}</h3>
                      <p>Study note · Practice brief</p>
                    </div>
                    {isOwned ? (
                      <Link
                        className="curriculum-row__action"
                        href={`/portal/learn/${course.slug}?module=${module.index}`}
                      >
                        {complete ? (
                          <>
                            <CheckIcon />
                            Complete
                          </>
                        ) : (
                          'Open'
                        )}
                        {!complete && <ArrowUpRightIcon />}
                      </Link>
                    ) : (
                      <span className="curriculum-row__locked">
                        <LockIcon />
                        Locked
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>

          <section className="course-section" id="path" aria-labelledby="path-title">
            <header className="course-section__head">
              <div>
                <p className="portal-kicker">
                  <span>After the curriculum</span>
                  <span>{pathLabel}</span>
                </p>
                <h2 id="path-title">
                  Where the work
                  <em>can lead.</em>
                </h2>
              </div>
            </header>

            <div className="course-path">
              {course.roles.length > 0 && (
                <div className="course-path__block">
                  <h3>{course.rolesLabel}</h3>
                  <ul>
                    {course.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              )}

              {course.projects?.length > 0 && (
                <div className="course-path__block">
                  <h3>{course.projectsLabel}</h3>
                  <ul className="course-path__list--projects">
                    {course.projects.map((project) => (
                      <li key={project}>{project}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {course.note && <p className="course-note">{course.note}</p>}
          </section>
        </div>

        <aside className="course-buy" aria-label="Course enrollment">
          <p className="course-buy__label">{isOwned ? 'Your access' : 'Course access'}</p>

          {isOwned ? (
            <div className="course-buy__owned">
              <span className="course-buy__stamp">
                <CheckIcon />
                Enrolled
              </span>
              <p>{progress.percent}% of the curriculum complete.</p>
              <div
                className="course-buy__progress"
                role="progressbar"
                aria-label="Course progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress.percent}
              >
                <span style={{ width: `${progress.percent}%` }} />
              </div>
            </div>
          ) : (
            <p className="course-buy__fee">
              {formatInr(course.feeInr)}
              <span>
                {typeof course.feeInr === 'number'
                  ? 'one-time course access'
                  : 'confirmed with the Yuvexa team'}
              </span>
            </p>
          )}

          <ul className="course-buy__includes">
            <li>
              <CheckIcon />
              All {course.modules.length} curriculum modules
            </li>
            <li>
              <CheckIcon />
              Study notes and practice briefs
            </li>
            <li>
              <CheckIcon />
              Progress tracking
            </li>
            <li>
              <CheckIcon />
              Career guidance access
            </li>
          </ul>

          {isOwned ? (
            <>
              <Link
                className="button button--dark course-buy__button"
                href={`/portal/learn/${course.slug}`}
              >
                Open study desk
                <ArrowRight className="button__arrow" />
              </Link>
              <Link className="course-buy__secondary" href="#curriculum">
                Review the curriculum
              </Link>
            </>
          ) : (
            <>
              <button
                className="button button--dark course-buy__button"
                type="button"
                onClick={openCheckout}
              >
                Enroll in course
                <ArrowRight className="button__arrow" />
              </button>
              <p className="course-buy__note">
                Preview enrollment · no payment is collected in this build.
              </p>
            </>
          )}
        </aside>
      </div>

      <div className="course-detail__closing">
        <p>Not sure this is the right domain?</p>
        <Link className="button button--outline" href="/#contact">
          Talk to a mentor
          <ArrowRight className="button__arrow" />
        </Link>
      </div>

      {checkoutOpen && (
        <div
          className="checkout-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCheckoutOpen(false)
          }}
        >
          <section
            className="checkout-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            ref={sheetRef}
            tabIndex={-1}
          >
            <button
              className="checkout-close"
              type="button"
              onClick={() => setCheckoutOpen(false)}
              aria-label="Close checkout"
              ref={closeRef}
            >
              ×
            </button>

            {confirmed ? (
              <div className="checkout-success">
                <span className="checkout-success__mark">
                  <CheckIcon />
                </span>
                <p className="portal-kicker">
                  <span>Enrollment confirmed</span>
                  <span>{purchase?.orderId}</span>
                </p>
                <h2 id="checkout-title" ref={successRef} tabIndex={-1}>
                  You&apos;re in.
                  <em>The work starts here.</em>
                </h2>
                <p>
                  {course.title} is now in your studio. Your study desk, modules,
                  and progress are ready.
                </p>
                <Link
                  className="button button--dark checkout-success__button"
                  href={`/portal/learn/${course.slug}`}
                >
                  Open study desk
                  <ArrowRight className="button__arrow" />
                </Link>
                <button
                  className="checkout-success__secondary"
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                >
                  Keep browsing
                </button>
              </div>
            ) : (
              <>
                <p className="portal-kicker">
                  <span>Enrollment checkout</span>
                  <span>Preview</span>
                </p>

                <h2 className="checkout-title" id="checkout-title">
                  Add this course
                  <em>to your studio.</em>
                </h2>

                <div className="checkout-course">
                  <img src={course.image} alt="" />
                  <div>
                    <span>{course.badge}</span>
                    <strong>{course.title}</strong>
                    <small>{course.modules.length} modules · study shelf access</small>
                  </div>
                </div>

                <dl className="checkout-summary">
                  <div>
                    <dt>Course access</dt>
                    <dd>{formatInr(course.feeInr)}</dd>
                  </div>
                  <div>
                    <dt>Total</dt>
                    <dd>{formatInr(course.feeInr)}</dd>
                  </div>
                </dl>

                <p className="checkout-preview">
                  Preview enrollment — no payment will be collected. Course fees are
                  confirmed with the Yuvexa team before real enrollment begins.
                </p>

                {checkoutError && (
                  <p className="checkout-error" role="alert">
                    {checkoutError}
                  </p>
                )}

                <button
                  className="button button--dark checkout-confirm"
                  type="button"
                  onClick={handleConfirm}
                >
                  Confirm enrollment
                  <ArrowRight className="button__arrow" />
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
