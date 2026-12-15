import { ArrowRight } from './Icons'
import { LogoLockup } from './BrandLogo'
import { Link } from '../router'

export function SiteHeader({
  homeHref = '#top',
  contactHref = '#contact',
  inert = false,
}) {
  return (
    <header className="site-header shell" inert={inert}>
      <Link className="brand" href={homeHref} aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </Link>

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
