import { BrandMark, LogoLockup } from '../components/BrandLogo'
import { Link, navigate } from '../router'
import { signOut } from './store'
import {
  BooksIcon,
  GridIcon,
  LogoutIcon,
  ShelfIcon,
} from './icons'

const navigation = [
  {
    href: '/portal',
    index: '01',
    label: 'Dashboard',
    shortLabel: 'Home',
    Icon: GridIcon,
    isActive: (pathname) => pathname === '/portal',
  },
  {
    href: '/portal/courses',
    index: '02',
    label: 'Course library',
    shortLabel: 'Courses',
    Icon: BooksIcon,
    isActive: (pathname) =>
      pathname === '/portal/courses' || pathname.startsWith('/portal/courses/'),
  },
  {
    href: '/portal/materials',
    index: '03',
    label: 'Study shelf',
    shortLabel: 'Shelf',
    Icon: ShelfIcon,
    isActive: (pathname) =>
      pathname === '/portal/materials' || pathname.startsWith('/portal/learn/'),
  },
]

function getInitials(name) {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (!parts.length) return 'Y'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function PortalShell({ student, pathname, children }) {
  function handleSignOut() {
    signOut()
    navigate('/', { replace: true })
  }

  return (
    <div className="portal-shell">
      <a className="portal-skip" href="#portal-main">
        Skip to content
      </a>

      <aside className="portal-rail">
        <div className="portal-rail__top">
          <Link className="portal-brand" href="/portal" aria-label="Yuvexa student studio">
            <LogoLockup className="portal-brand__logo" />
          </Link>
          <p className="portal-rail__label">Student studio</p>
        </div>

        <nav className="portal-nav" aria-label="Student portal">
          {navigation.map(({ href, index, label, shortLabel, Icon, isActive }) => {
            const active = isActive(pathname)
            return (
              <Link
                className={`portal-nav__link${active ? ' is-active' : ''}`}
                href={href}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                key={href}
              >
                <span className="portal-nav__num">{index}</span>
                <Icon className="portal-nav__icon" />
                <span className="portal-nav__label portal-nav__label--full">{label}</span>
                <span className="portal-nav__label portal-nav__label--short">{shortLabel}</span>
              </Link>
            )
          })}
        </nav>

        <div className="portal-rail__foot">
          <div className="portal-identity">
            <span className="portal-identity__avatar" aria-hidden="true">
              {getInitials(student.name)}
            </span>
            <span className="portal-identity__copy">
              <strong>{student.name}</strong>
              <span>{student.email}</span>
            </span>
          </div>

          <div className="portal-rail__actions">
            <Link className="portal-rail__text-link" href="/">
              Back to site
            </Link>
            <button className="portal-signout" type="button" onClick={handleSignOut}>
              <LogoutIcon />
              Sign out
            </button>
          </div>
        </div>

        <BrandMark className="portal-rail__mark" />
      </aside>

      <main className="portal-main" id="portal-main">
        {children}
      </main>
    </div>
  )
}
