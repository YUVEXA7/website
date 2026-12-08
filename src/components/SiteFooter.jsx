import { ArrowRight } from './Icons'
import { BrandMark, LogoLockup } from './BrandLogo'
import './SiteFooter.css'

const year = new Date().getFullYear()

export function SiteFooter({ inert = false }) {
  return (
    <footer className="site-footer" id="contact" inert={inert}>
      <BrandMark className="site-footer__mark" />

      <div className="shell site-footer__inner">
        <div className="site-footer__top">
          <a className="site-footer__brand" href="#top" aria-label="Yuvexa home">
            <LogoLockup className="site-footer__logo" />
          </a>

          <div className="site-footer__contact">
            <p className="site-footer__label">Start a conversation</p>
            <a className="site-footer__email" href="mailto:chiragshetty@yuvexa.co.in">
              chiragshetty@yuvexa.co.in
              <ArrowRight />
            </a>
          </div>
        </div>

        <div className="site-footer__main">
          <p className="site-footer__statement">
            Skills open doors.
            <em>Proof gets you noticed.</em>
          </p>

          <nav className="site-footer__nav" aria-label="Footer">
            <div className="site-footer__col">
              <h2>Explore</h2>
              <a href="#services">Programs</a>
              <a href="#courses">Top courses</a>
              <a href="#career">Career guidance</a>
              <a href="#vision">Our vision</a>
            </div>

            <div className="site-footer__col">
              <h2>Connect</h2>
              <a href="mailto:chiragshetty@yuvexa.co.in">Email us</a>
              <a href="#top">Back to top&nbsp; ↑</a>
            </div>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} Yuvexa</p>
          <p>Learn. Build. Get placed.</p>
        </div>
      </div>
    </footer>
  )
}
