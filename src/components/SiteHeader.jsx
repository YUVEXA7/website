import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'
import { LogoLockup } from './BrandLogo'

export function SiteHeader() {
  return (
    <header className="site-header shell">
      <Link className="brand" to="/" aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </Link>

      <div className="header-actions">
        <a className="button button--outline button--contact" href="/#contact">
          Contact Us
        </a>
        <a className="button button--dark button--header" href="/#contact">
          Let&apos;s Talk
          <ArrowRight className="button__arrow" />
        </a>
      </div>
    </header>
  )
}
