import { ArrowRight } from './Icons'
import { BrandMark, LogoWordmark } from './BrandLogo'
import { WaveField } from './WaveField'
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

const pageLinks = [
  { label: 'All courses', href: '/courses' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About us', href: '/about' },
  { label: 'Blog', href: '/blog' },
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
        : resolvedVariant === 'page'
          ? pageLinks
          : homeLinks

  return (
    <footer className="site-footer" id="contact" inert={inert}>
      <div className="site-footer__flow" aria-hidden="true">
        <WaveField />
      </div>
      <BrandMark className="site-footer__mark" />

      {/* Top edge cut exactly along the first wave border from WaveField. */}
      <div className="site-footer__cut" aria-hidden="true">
        <svg viewBox="0 0 1536 430" preserveAspectRatio="none" focusable="false">
          <path
            d="M0 78C145 52 230 53 342 116C456 180 545 190 663 146C793 97 873 31 1005 47C1141 64 1211 135 1317 142C1400 147 1473 115 1536 83V430H0Z"
            fill="#e5ceb4"
          />
        </svg>
      </div>

      <div className="shell site-footer__inner">
        <div className="site-footer__top">
          <Link className="site-footer__brand" href={homeHref} aria-label="Yuvexa home">
            <span className="brand-tile site-footer__tile" aria-hidden="true">
              <BrandMark className="brand-tile__mark" gradient />
            </span>
            <LogoWordmark className="brand-word site-footer__word" />
          </Link>

          <div className="site-footer__contact">
            <p className="site-footer__label">Start a conversation</p>
            <a className="site-footer__email" href="mailto:support@yuvexa.co.in">
              support@yuvexa.co.in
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
              <a href="mailto:support@yuvexa.co.in">Contact Us</a>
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
