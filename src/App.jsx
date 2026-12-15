import { useLayoutEffect, useState } from 'react'
import { useHeroIntro } from './hooks/useHeroIntro'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'
import { useLocation } from './router'

function App() {
  const location = useLocation()
  const { pathname } = location
  const isCoursesPage = pathname === '/courses'
  const isBlogPage = pathname === '/blog'
  const isBlogPost = pathname.startsWith('/blog/')
  const isHome = !isCoursesPage && !isBlogPage && !isBlogPost

  let blogSlug = ''
  if (isBlogPost) {
    try {
      blogSlug = decodeURIComponent(pathname.slice('/blog/'.length))
    } catch {
      blogSlug = pathname.slice('/blog/'.length)
    }
  }

  // The logo intro only plays on a fresh load of the home page. Returning
  // from another page lands straight on the home content.
  const [introSeen, setIntroSeen] = useState(!isHome)
  const intro = useHeroIntro(isHome && !introSeen)

  useLayoutEffect(() => {
    if (!isHome || !intro.active) setIntroSeen(true)
  }, [isHome, intro.active])

  // A fresh load of the home page always starts at the top with the intro.
  // Drop any stale in-page #section from the URL so a reload does not skip it.
  // Deep links such as /courses#catalog or /blog#latest are honored on first load.
  useLayoutEffect(() => {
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

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [isHome, location.hash, location.key])

  if (isCoursesPage) return <CoursesPage />
  if (isBlogPage) return <BlogPage />
  if (isBlogPost) return <BlogPostPage slug={blogSlug} />
  return <HomePage intro={intro} />
}

export default App
