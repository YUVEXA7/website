import { useEffect, useState } from 'react'

const NAVIGATE_EVENT = 'yuvexa:navigate'
let locationKey = 0

export function normalizePathname(pathname) {
  if (!pathname || pathname === '/index.html') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

function readLocation(key) {
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
    key,
  }
}

export function useLocation() {
  const [location, setLocation] = useState(() => readLocation(0))

  useEffect(() => {
    const update = () => {
      locationKey += 1
      setLocation(readLocation(locationKey))
    }

    window.addEventListener('popstate', update)
    window.addEventListener(NAVIGATE_EVENT, update)

    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(NAVIGATE_EVENT, update)
    }
  }, [])

  return location
}

// Programmatic navigation for auth redirects and actions that should update
// the URL without rendering an anchor.
export function navigate(href, { replace = false } = {}) {
  const url = new URL(href, window.location.href)
  const next = url.pathname + url.search + url.hash

  if (replace) {
    window.history.replaceState(window.history.state, '', next)
  } else {
    window.history.pushState({}, '', next)
  }

  // Guard redirects run from mount effects, which can fire before the app's
  // location listener has subscribed. Announcing on a microtask lets the
  // listener attach first, so the new route actually renders.
  if (typeof queueMicrotask === 'function') {
    queueMicrotask(() => window.dispatchEvent(new Event(NAVIGATE_EVENT)))
  } else {
    window.dispatchEvent(new Event(NAVIGATE_EVENT))
  }
}

// Client-side link for moving between pages. Same-page anchors are left to the
// browser so the smooth-scroll CSS and native hash behavior still apply.
export function Link({ href, onClick, children, ...rest }) {
  function handleClick(event) {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    if (rest.target && rest.target !== '_self') return

    const url = new URL(href, window.location.href)
    if (url.origin !== window.location.origin) return

    if (normalizePathname(url.pathname) === normalizePathname(window.location.pathname)) {
      if (url.hash) return

      event.preventDefault()

      if (url.search !== window.location.search) {
        window.history.pushState({}, '', url.pathname + url.search)
        window.dispatchEvent(new Event(NAVIGATE_EVENT))
        return
      }

      if (window.location.hash) {
        window.history.pushState({}, '', url.pathname + url.search)
        window.dispatchEvent(new Event(NAVIGATE_EVENT))
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
      return
    }

    event.preventDefault()
    window.history.pushState({}, '', url.pathname + url.search + url.hash)
    window.dispatchEvent(new Event(NAVIGATE_EVENT))
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
