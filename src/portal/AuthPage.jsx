import { useEffect, useState } from 'react'
import { ArrowRight, SparkleIcon } from '../components/Icons'
import { BrandMark, LogoLockup } from '../components/BrandLogo'
import { usePageTitle } from '../hooks/usePageTitle'
import { Link, navigate, useLocation } from '../router'
import { signIn, signUp, useCurrentStudent } from './store'
import './AuthPage.css'

const asideIndex = [
  ['01', 'Learn the skills'],
  ['02', 'Build the proof'],
  ['03', 'Get placed'],
]

export function AuthPage({ mode = 'signup', nextPath }) {
  const location = useLocation()
  const student = useCurrentStudent()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const requestedNext = new URLSearchParams(location.search).get('next')
  const destination =
    (nextPath && nextPath.startsWith('/portal') ? nextPath : null) ||
    (requestedNext && requestedNext.startsWith('/portal') ? requestedNext : null) ||
    '/portal'

  const isSignup = mode === 'signup'

  usePageTitle(
    isSignup
      ? 'Create your student account — Yuvexa'
      : 'Sign in to your student studio — Yuvexa',
  )

  useEffect(() => {
    setError('')
    setPassword('')
    setShowPassword(false)
  }, [mode])

  useEffect(() => {
    if (student) navigate(destination, { replace: true })
  }, [destination, student])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)

    const result = isSignup
      ? await signUp({ name, email, password })
      : await signIn({ email, password })

    setBusy(false)

    if (result.error) {
      setError(result.error)
      return
    }

    navigate(destination, { replace: true })
  }

  const nextQuery = requestedNext
    ? `?next=${encodeURIComponent(requestedNext)}`
    : ''
  const switchHref = isSignup ? `/login${nextQuery}` : `/signup${nextQuery}`
  const switchLabel = isSignup ? 'Already have an account?' : 'New to Yuvexa?'
  const switchAction = isSignup ? 'Sign in' : 'Create an account'

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <Link className="auth-brand" href="/" aria-label="Yuvexa home">
          <LogoLockup className="auth-brand__logo" />
        </Link>

        <div className="auth-aside__body">
          <p className="auth-kicker">
            <SparkleIcon />
            Student studio
          </p>

          <h1 className="auth-aside__title">
            Your next chapter
            <em>has a desk.</em>
          </h1>

          <p className="auth-aside__copy">
            One place for the domains you&apos;re studying, the work you&apos;re
            building, and the proof you&apos;ll carry into interviews.
          </p>

          <ol className="auth-index" aria-label="What the student studio holds">
            {asideIndex.map(([number, label]) => (
              <li key={number}>
                <span>{number}</span>
                {label}
              </li>
            ))}
          </ol>
        </div>

        <p className="auth-aside__foot">Learn. Build. Get placed.</p>
        <BrandMark className="auth-aside__mark" />
      </aside>

      <main className="auth-main">
        <div className="auth-form-wrap">
          <p className="auth-form__kicker">
            <span className="auth-form__rule" aria-hidden="true" />
            {isSignup ? 'New student / 2026' : 'Returning student'}
          </p>

          <h2 className="auth-form__title">
            {isSignup ? (
              <>
                Create your
                <em>student account.</em>
              </>
            ) : (
              <>
                Welcome back
                <em>to your studio.</em>
              </>
            )}
          </h2>

          <p className="auth-form__intro">
            {isSignup
              ? 'Choose a domain, learn at your own pace, and keep every note and project in one place.'
              : 'Sign in to pick up where you left off—your courses, progress, and study shelf are waiting.'}
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <label className="auth-field" htmlFor="student-name">
                <span className="auth-field__label">Full name</span>
                <input
                  id="student-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoFocus
                  aria-invalid={Boolean(error && !name.trim())}
                />
              </label>
            )}

            <label className="auth-field" htmlFor="student-email">
              <span className="auth-field__label">Email</span>
              <input
                id="student-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoFocus={!isSignup}
                aria-invalid={Boolean(error && !email.trim())}
              />
            </label>

            <label className="auth-field" htmlFor="student-password">
              <span className="auth-field__label">Password</span>
              <span className="auth-field__control">
                <input
                  id="student-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  placeholder={isSignup ? 'At least 8 characters' : 'Your password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(error && !password)}
                />
                <button
                  className="auth-field__reveal"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>

            {error && (
              <p className="auth-form__error" role="alert">
                {error}
              </p>
            )}

            <button className="auth-submit" type="submit" disabled={busy}>
              <span>
                {busy
                  ? isSignup
                    ? 'Creating your studio...'
                    : 'Signing in...'
                  : isSignup
                    ? 'Create account & enter studio'
                    : 'Enter student studio'}
              </span>
              <ArrowRight />
            </button>
          </form>

          <p className="auth-switch">
            {switchLabel}{' '}
            <Link href={switchHref}>{switchAction}</Link>
          </p>

          <p className="auth-fineprint">
            Preview account — your details stay in this browser until a secure
            student account service is connected.
          </p>
        </div>

        <Link className="auth-back" href="/">
          ← Back to Yuvexa
        </Link>
      </main>
    </div>
  )
}
