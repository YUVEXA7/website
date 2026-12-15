import { ArrowRight } from './Icons'
import { LogoLockup } from './BrandLogo'
import { Link, useLocation } from '../router'

export function SiteHeader({
  homeHref = '#top',
  contactHref = '#contact',
  inert = false,
}) {
  const location = useLocation()
  const isCourses = location.pathname === '/courses'

  return (
    <header className="site-header shell" inert={inert}>
      <Link className="brand" href={homeHref} aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </Link>

      <nav className="primary-nav" aria-label="Primary">
        <Link
          className={['primary-nav__link', isCourses ? 'is-active' : '']
            .filter(Boolean)
            .join(' ')}
          href="/courses"
          aria-current={isCourses ? 'page' : undefined}
        >
          Courses
        </Link>
      </nav>

      <div className="header-actions">
        <Link className="button button--outline button--contact" href={contactHref}>
          Contact Us
        </Link>
        <Link className="button button--dark button--header" href={contactHref}>
          Let&apos;s Talk
          <ArrowRight className="button__arrow" />
        </Link>
      </div>
    </header>
  )
}
