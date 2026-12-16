import { ArrowRight } from './Icons'
import { LogoLockup } from './BrandLogo'
import { useCurrentStudent } from '../portal/store'
import { Link, useLocation } from '../router'

export function SiteHeader({
  homeHref = '#top',
  contactHref = '#contact',
  inert = false,
}) {
  const location = useLocation()
  const student = useCurrentStudent()
  const isCourses = location.pathname === '/courses'
  const isBlog = location.pathname === '/blog' || location.pathname.startsWith('/blog/')

  const navLinks = [
    { href: '/courses', label: 'Courses', active: isCourses },
    { href: '/blog', label: 'Blog', active: isBlog },
  ]

  return (
    <header className="site-header shell" inert={inert}>
      <Link className="brand" href={homeHref} aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </Link>

      <nav className="primary-nav" aria-label="Primary">
        {navLinks.map((link) => (
          <Link
            className={['primary-nav__link', link.active ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')}
            href={link.href}
            aria-current={link.active ? 'page' : undefined}
            key={link.href}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <Link
          className="header-student"
          href={student ? '/portal' : '/login'}
          aria-label={student ? 'Open your student studio' : 'Student sign in'}
        >
          {student ? 'My studio' : 'Student login'}
        </Link>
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
