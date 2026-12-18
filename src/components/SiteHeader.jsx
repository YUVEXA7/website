import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, MenuIcon, UserIcon } from './Icons'
import { BrandMark, LogoWordmark } from './BrandLogo'
import { useCurrentStudent } from '../portal/store'
import { Link, useLocation } from '../router'

const solutionLinks = [
  {
    href: '/courses',
    label: 'Courses',
    hint: 'Six specialized career domains',
  },
  {
    href: '/projects',
    label: 'Projects',
    hint: 'Practical work and portfolio proof',
  },
  {
    href: '/services',
    label: 'Services',
    hint: 'Placement training at colleges',
  },
]

export function SiteHeader({
  homeHref = '#top',
  contactHref = '#contact',
  inert = false,
}) {
  const location = useLocation()
  const student = useCurrentStudent()
  const { pathname } = location
  const [solutionOpen, setSolutionOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSolutionOpen, setMobileSolutionOpen] = useState(false)
  const navRef = useRef(null)
  const solutionRef = useRef(null)
  const solutionTriggerRef = useRef(null)
  const hoverOpenedRef = useRef(false)
  const indicatorTargetRef = useRef(null)
  const mobileNavRef = useRef(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false })

  const isHome = pathname === '/'
  const isCourses = pathname === '/courses'
  const isProjects = pathname === '/projects'
  const isServices = pathname === '/services'
  const isSolution = isCourses || isProjects || isServices
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/')
  const isWork = pathname === '/work'
  const isAbout = pathname === '/about'

  const showIndicator = (target) => {
    const nav = navRef.current
    if (!nav || !target) return
    indicatorTargetRef.current = target
    const navRect = nav.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    if (!targetRect.width) return
    setIndicator({
      left: targetRect.left - navRect.left,
      width: targetRect.width,
      visible: true,
    })
  }

  const hideIndicator = () => {
    indicatorTargetRef.current = null
    setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev))
  }

  useEffect(() => {
    hoverOpenedRef.current = false
    indicatorTargetRef.current = null
    setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev))
    setSolutionOpen(false)
    setMobileOpen(false)
    setMobileSolutionOpen(false)
  }, [pathname, location.search, location.hash])

  useEffect(() => {
    const handleResize = () => {
      const target = indicatorTargetRef.current
      const nav = navRef.current
      if (!target || !nav) return
      const navRect = nav.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      if (!targetRect.width) return
      setIndicator({
        left: targetRect.left - navRect.left,
        width: targetRect.width,
        visible: true,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!solutionOpen) return undefined

    const handlePointerDown = (event) => {
      if (!solutionRef.current?.contains(event.target)) {
        hoverOpenedRef.current = false
        setSolutionOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        hoverOpenedRef.current = false
        setSolutionOpen(false)
        solutionTriggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [solutionOpen])

  useEffect(() => {
    if (!mobileOpen) return undefined

    const handlePointerDown = (event) => {
      if (
        !mobileNavRef.current?.contains(event.target) &&
        !event.target.closest?.('.menu-button')
      ) {
        setMobileOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  const closeMenus = () => {
    hoverOpenedRef.current = false
    setSolutionOpen(false)
    setMobileOpen(false)
    setMobileSolutionOpen(false)
  }

  const handleMobileToggle = () => {
    setMobileOpen((open) => {
      const next = !open
      if (next) setMobileSolutionOpen(isSolution)
      return next
    })
  }

  const handleNavMouseLeave = () => {
    const nav = navRef.current
    const active = document.activeElement
    if (!nav || !active || !nav.contains(active)) {
      hideIndicator()
      return
    }
    if (solutionRef.current?.contains(active)) {
      showIndicator(solutionTriggerRef.current)
      return
    }
    if (active.classList.contains('primary-nav__link')) {
      showIndicator(active)
      return
    }
    hideIndicator()
  }

  const handleNavBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      hideIndicator()
    }
  }

  return (
    <header className="site-header shell" inert={inert}>
      <Link className="brand" href={homeHref} aria-label="Yuvexa home">
        <span className="brand-tile brand__tile" aria-hidden="true">
          <BrandMark className="brand-tile__mark" gradient />
        </span>
        <LogoWordmark className="brand-word brand__word" />
      </Link>

      <nav
        className="primary-nav"
        aria-label="Primary"
        ref={navRef}
        onMouseLeave={handleNavMouseLeave}
        onBlur={handleNavBlur}
      >
        <span
          className={['primary-nav__indicator', indicator.visible ? 'is-visible' : '']
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
          style={{
            '--indicator-left': `${indicator.left}px`,
            '--indicator-width': `${indicator.width}px`,
          }}
        />

        <Link
          className={['primary-nav__link', isHome ? 'is-active' : '']
            .filter(Boolean)
            .join(' ')}
          href={homeHref}
          aria-current={isHome ? 'page' : undefined}
          onMouseEnter={(event) => showIndicator(event.currentTarget)}
          onFocus={(event) => showIndicator(event.currentTarget)}
        >
          Home
        </Link>

        <div
          className={['primary-nav__item', solutionOpen ? 'is-open' : '']
            .filter(Boolean)
            .join(' ')}
          ref={solutionRef}
          onMouseEnter={() => {
            if (!solutionOpen) hoverOpenedRef.current = true
            setSolutionOpen(true)
            showIndicator(solutionTriggerRef.current)
          }}
          onMouseLeave={() => {
            hoverOpenedRef.current = false
            if (!solutionRef.current?.contains(document.activeElement)) {
              setSolutionOpen(false)
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              hoverOpenedRef.current = false
              setSolutionOpen(false)
            }
          }}
        >
          <button
            ref={solutionTriggerRef}
            type="button"
            className={[
              'primary-nav__link',
              'primary-nav__trigger',
              isSolution ? 'is-active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-expanded={solutionOpen}
            aria-haspopup="true"
            aria-controls="solution-menu"
            onFocus={(event) => showIndicator(event.currentTarget)}
            onClick={() => {
              // A mouse click after hover should pin the menu open instead of
              // toggling closed what hover just revealed. Subsequent clicks
              // (and keyboard activation) toggle normally.
              if (hoverOpenedRef.current) {
                hoverOpenedRef.current = false
                setSolutionOpen(true)
                return
              }
              setSolutionOpen((open) => !open)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                hoverOpenedRef.current = false
                setSolutionOpen(true)
                requestAnimationFrame(() => {
                  solutionRef.current
                    ?.querySelector('.nav-dropdown__link')
                    ?.focus()
                })
              }
            }}
          >
            Solution
            <ChevronDown className="primary-nav__chevron" />
          </button>

          <div
            className={['nav-dropdown', solutionOpen ? 'is-open' : '']
              .filter(Boolean)
              .join(' ')}
            id="solution-menu"
          >
            {solutionLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  className={['nav-dropdown__link', active ? 'is-active' : '']
                    .filter(Boolean)
                    .join(' ')}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={closeMenus}
                  key={link.href}
                >
                  <span className="nav-dropdown__label">{link.label}</span>
                  <span className="nav-dropdown__hint">{link.hint}</span>
                </Link>
              )
            })}
          </div>
        </div>

        <Link
          className={['primary-nav__link', isBlog ? 'is-active' : '']
            .filter(Boolean)
            .join(' ')}
          href="/blog"
          aria-current={isBlog ? 'page' : undefined}
          onMouseEnter={(event) => showIndicator(event.currentTarget)}
          onFocus={(event) => showIndicator(event.currentTarget)}
        >
          Blog
        </Link>

        <Link
          className={['primary-nav__link', isWork ? 'is-active' : '']
            .filter(Boolean)
            .join(' ')}
          href="/work"
          aria-current={isWork ? 'page' : undefined}
          onMouseEnter={(event) => showIndicator(event.currentTarget)}
          onFocus={(event) => showIndicator(event.currentTarget)}
        >
          Work
        </Link>

        <Link
          className={['primary-nav__link', isAbout ? 'is-active' : '']
            .filter(Boolean)
            .join(' ')}
          href="/about"
          aria-current={isAbout ? 'page' : undefined}
          onMouseEnter={(event) => showIndicator(event.currentTarget)}
          onFocus={(event) => showIndicator(event.currentTarget)}
        >
          About Us
        </Link>
      </nav>

      <div className="header-actions">
        <Link
          className="header-student"
          href={student ? '/portal' : '/login'}
          aria-label={student ? 'Open your student studio' : 'Student sign in'}
        >
          <span className="header-student__icon" aria-hidden="true">
            <UserIcon className="header-student__glyph" />
          </span>
          <span className="header-student__label">
            {student ? 'My studio' : 'Student login'}
          </span>
        </Link>
        <Link className="button button--dark button--header" href={contactHref}>
          Let&apos;s Talk
          <ArrowRight className="button__arrow" />
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={handleMobileToggle}
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      <div
        ref={mobileNavRef}
        id="mobile-nav"
        className={['mobile-nav', mobileOpen ? 'is-open' : '']
          .filter(Boolean)
          .join(' ')}
      >
        <nav aria-label="Mobile">
          <Link
            className={['mobile-nav__link', isHome ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')}
            href={homeHref}
            aria-current={isHome ? 'page' : undefined}
            onClick={closeMenus}
          >
            Home
          </Link>

          <div
            className={[
              'mobile-nav__group',
              mobileSolutionOpen ? 'is-open' : '',
              isSolution ? 'has-active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <button
              type="button"
              className="mobile-nav__group-toggle"
              aria-expanded={mobileSolutionOpen}
              aria-controls="mobile-solution"
              onClick={() => setMobileSolutionOpen((open) => !open)}
            >
              Solution
              <ChevronDown />
            </button>

            <div className="mobile-nav__sub" id="mobile-solution">
              {solutionLinks.map((link) => {
                const active = pathname === link.href
                return (
                  <Link
                    className={active ? 'is-active' : undefined}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeMenus}
                    key={link.href}
                  >
                    <span>{link.label}</span>
                    <small>{link.hint}</small>
                  </Link>
                )
              })}
            </div>
          </div>

          <Link
            className={['mobile-nav__link', isBlog ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')}
            href="/blog"
            aria-current={isBlog ? 'page' : undefined}
            onClick={closeMenus}
          >
            Blog
          </Link>

          <Link
            className={['mobile-nav__link', isWork ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')}
            href="/work"
            aria-current={isWork ? 'page' : undefined}
            onClick={closeMenus}
          >
            Work
          </Link>

          <Link
            className={['mobile-nav__link', isAbout ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')}
            href="/about"
            aria-current={isAbout ? 'page' : undefined}
            onClick={closeMenus}
          >
            About Us
          </Link>
        </nav>

        <div className="mobile-nav__actions">
          <Link
            className="mobile-nav__student"
            href={student ? '/portal' : '/login'}
            aria-label={student ? 'Open your student studio' : 'Student sign in'}
            onClick={closeMenus}
          >
            <span className="mobile-nav__student-icon" aria-hidden="true">
              <UserIcon />
            </span>
            {student ? 'My studio' : 'Student login'}
          </Link>
        </div>
      </div>
    </header>
  )
}
