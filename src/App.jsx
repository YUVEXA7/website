import { useState } from 'react'
import {
  AiIcon,
  ArrowRight,
  ChevronDown,
  CodeIcon,
  LayersIcon,
  MenuIcon,
  SparkleIcon,
} from './components/Icons'
import { LogoLockup } from './components/BrandLogo'
import heroArtwork from './assets/hero-artwork.png'

const navItems = [
  { label: 'Home', href: '#top', active: true },
  { label: 'Solutions', href: '#services', dropdown: true },
  { label: 'Products', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
]

const services = [
  {
    title: 'Product Development',
    description: 'Web & mobile apps people love.',
    Icon: CodeIcon,
  },
  {
    title: 'AI Solutions',
    description: 'Custom AI tools for real use cases.',
    Icon: AiIcon,
  },
  {
    title: 'Business Platforms',
    description: 'SaaS, CRM & digital transformation.',
    Icon: LayersIcon,
  },
]

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header shell">
      <a className="brand" href="#top" aria-label="Yuvexa home">
        <LogoLockup className="brand__logo" />
      </a>

      <nav className="primary-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.label}
            className={`primary-nav__link${item.active ? ' is-active' : ''}`}
            href={item.href}
          >
            {item.label}
            {item.dropdown && <ChevronDown className="primary-nav__chevron" />}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="button button--outline button--contact" href="#contact">
          Contact Us
        </a>
        <a className="button button--dark button--header" href="#contact">
          Let&apos;s Talk
          <ArrowRight className="button__arrow" />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
      >
        <nav aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
              {item.dropdown && <ChevronDown className="primary-nav__chevron" />}
            </a>
          ))}
        </nav>
        <a className="button button--dark mobile-nav__contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Contact Us
          <ArrowRight className="button__arrow" />
        </a>
      </div>
    </header>
  )
}

function HeroArt() {
  return (
    <div className="hero-art">
      <img className="hero-art__image" src={heroArtwork} alt="" draggable="false" />
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="page" id="top">
      <div className="atmosphere" aria-hidden="true">
        <span className="atmosphere__glow atmosphere__glow--top" />
        <span className="atmosphere__glow atmosphere__glow--side" />
        <span className="atmosphere__wash" />
      </div>

      <div className="wave-field" aria-hidden="true">
        <svg viewBox="0 0 1536 430" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave-one-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6e8d8" stopOpacity="0.8" />
              <stop offset="1" stopColor="#f0ddc8" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="wave-two-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#faf0e3" stopOpacity="0.95" />
              <stop offset="1" stopColor="#f7ecdd" stopOpacity="0.78" />
            </linearGradient>
          </defs>

          <path
            d="M0 78C145 52 230 53 342 116C456 180 545 190 663 146C793 97 873 31 1005 47C1141 64 1211 135 1317 142C1400 147 1473 115 1536 83V430H0Z"
            fill="url(#wave-one-gradient)"
          />
          <path
            d="M0 151C154 117 244 153 361 201C477 249 584 251 707 209C851 160 944 116 1075 133C1211 151 1304 201 1403 194C1462 189 1504 176 1536 162V430H0Z"
            fill="url(#wave-two-gradient)"
          />
          <path
            d="M0 242C179 206 291 253 428 287C588 327 703 303 839 270C991 233 1122 232 1248 254C1357 273 1452 280 1536 260V430H0Z"
            fill="#fbf4e8"
            opacity="0.92"
          />
          <path
            d="M0 295C196 266 386 312 580 330C792 350 956 312 1121 292C1273 274 1410 289 1536 312V430H0Z"
            fill="#fdf8ef"
            opacity="0.68"
          />
        </svg>
      </div>

      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow-pill">
              <SparkleIcon className="eyebrow-pill__icon" />
              <span>Digital&nbsp; ·&nbsp; AI&nbsp; ·&nbsp; SaaS&nbsp; ·&nbsp; Mobile</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span>Building Digital</span>
              <span>Products for</span>
              <span>Real-World Impact</span>
            </h1>

            <p className="hero-description">
              We design, build, and scale web and mobile products
              <br className="hero-description__break" />
              for startups, enterprises, and forward-thinking businesses.
            </p>

            <div className="hero-ctas">
              <a className="button button--dark button--primary" href="#contact">
                Get Started
                <ArrowRight className="button__arrow" />
              </a>
              <a className="button button--outline button--secondary" href="#services">
                Our Solutions
              </a>
            </div>
          </div>

          <HeroArt />
        </section>

        <section className="services" id="services" aria-label="What we do">
          <div className="services__grid">
            {services.map(({ title, description, Icon }) => (
              <article className="service" key={title}>
                <div className="service__icon">
                  <Icon className="service__icon-glyph" />
                </div>
                <div className="service__copy">
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
