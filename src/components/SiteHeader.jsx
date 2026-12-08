import { ArrowRight } from './Icons'
import { LogoLockup } from './BrandLogo'

export function SiteHeader({ inert = false }) {
  return (
    <header className="site-header shell" inert={inert}>
      <a className="brand" href="#top" aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </a>

      <div className="header-actions">
        <a className="button button--outline button--contact" href="#contact">
          Contact Us
        </a>
        <a className="button button--dark button--header" href="#contact">
          Let&apos;s Talk
          <ArrowRight className="button__arrow" />
        </a>
      </div>
    </header>
  )
}
