import { useLayoutEffect, useRef } from 'react'
import { AboutPage } from './pages/AboutPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'
import { WorkPage } from './pages/WorkPage'
import { AuthPage } from './portal/AuthPage'
import { PortalPage } from './portal/PortalPage'
import { useLocation } from './router'

function App() {
  const location = useLocation()
  const { pathname } = location
  const isHome = pathname === '/'
  const isCoursesPage = pathname === '/courses'
  const isBlogPage = pathname === '/blog'
  const isBlogPost = pathname.startsWith('/blog/')
  const isPortal = pathname === '/portal' || pathname.startsWith('/portal/')
  const isAuthPage = pathname === '/signup' || pathname === '/login'

  let blogSlug = ''
  if (isBlogPost) {
    try {
      blogSlug = decodeURIComponent(pathname.slice('/blog/'.length))
    } catch {
      blogSlug = pathname.slice('/blog/'.length)
    }
  }

  // A fresh load of the home page starts at the top without replaying the
  // full-screen intro curtain. Drop any stale in-page #section from the URL.
  // Deep links such as /courses#catalog or /blog#latest are honored on first load.
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== pathname
    previousPath.current = pathname

    if (location.key === 0) {
      if (isHome) {
        if (window.location.hash) {
          window.history.replaceState(
            window.history.state,
            '',
            window.location.pathname + window.location.search,
          )
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        return
      }

      if (location.hash) {
        const id = decodeURIComponent(location.hash.slice(1))
        document.getElementById(id)?.scrollIntoView({
          behavior: 'instant',
          block: 'start',
        })
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
      return
    }

    // Query-string-only changes (module navigation, filters) should leave the
    // scroll position alone unless a specific anchor was requested.
    if (!pathChanged && !location.hash) return

    // Keep navigation predictable: scroll to a requested in-page target, or to
    // the top when switching pages. Same-page anchors are handled natively.
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' })
        return
      }
    }

    if (pathChanged) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [isHome, location.hash, location.key, pathname])

  if (isAuthPage) {
    return <AuthPage mode={pathname === '/signup' ? 'signup' : 'login'} />
  }

  if (isPortal) {
    return <PortalPage pathname={pathname} search={location.search} />
  }

  if (isCoursesPage) return <CoursesPage />
  if (pathname === '/projects') return <ProjectsPage />
  if (pathname === '/services') return <ServicesPage />
  if (pathname === '/work') return <WorkPage />
  if (pathname === '/about') return <AboutPage />
  if (isBlogPage) return <BlogPage />
  if (isBlogPost) return <BlogPostPage slug={blogSlug} />
  return <HomePage />
}

export default App
