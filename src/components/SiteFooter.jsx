import { ArrowRight } from './Icons'
import { BrandMark, LogoLockup } from './BrandLogo'
import { Link } from '../router'
import './SiteFooter.css'

const year = new Date().getFullYear()

const homeLinks = [
  { label: 'All courses', href: '/courses' },
  { label: 'Blog', href: '/blog' },
  { label: 'Featured courses', href: '#courses' },
  { label: 'Career guidance', href: '#career' },
  { label: 'Our vision', href: '#vision' },
  { label: 'Student login', href: '/login' },
]

const coursesLinks = [
  { label: 'All courses', href: '#catalog' },
  { label: 'Blog', href: '/blog' },
  { label: 'Featured courses', href: '/#courses' },
  { label: 'Career guidance', href: '/#career' },
  { label: 'Our vision', href: '/#vision' },
  { label: 'Student login', href: '/login' },
]

const blogLinks = [
  { label: 'All courses', href: '/courses' },
  { label: 'Featured courses', href: '/#courses' },
  { label: 'Career guidance', href: '/#career' },
  { label: 'Our vision', href: '/#vision' },
  { label: 'Back to journal', href: '/blog' },
  { label: 'Student login', href: '/login' },
]

export function SiteFooter({
  inert = false,
  isHome = true,
  variant,
  homeHref = isHome ? '#top' : '/',
}) {
  const resolvedVariant = variant ?? (isHome ? 'home' : 'courses')
  const exploreLinks =
    resolvedVariant === 'blog'
      ? blogLinks
      : resolvedVariant === 'courses'
        ? coursesLinks
        : homeLinks

  return (
    <footer className="site-footer" id="contact" inert={inert}>
      <BrandMark className="site-footer__mark" />

      <div className="shell site-footer__inner">
        <div className="site-footer__top">
          <Link className="site-footer__brand" href={homeHref} aria-label="Yuvexa home">
            <LogoLockup className="site-footer__logo" />
          </Link>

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
              {exploreLinks.map((link) => (
                <Link href={link.href} key={link.label}>
                  {link.label}
                </Link>
              ))}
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
