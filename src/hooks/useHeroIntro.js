import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

const stageDurations = {
  logo: 1150,
  slide: 1250,
}

const nextStage = {
  logo: 'slide',
  slide: 'off',
}

function canPlayIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.scrollY > 2) return false
  return true
}

export function useHeroIntro(enabled = true) {
  const [stage, setStage] = useState(() =>
    enabled && canPlayIntro() ? 'logo' : 'off',
  )
  const active = enabled && stage !== 'off'

  // Leaving the home page (or suppressing a replay) ends the intro cleanly.
  useEffect(() => {
    if (!enabled && stage !== 'off') setStage('off')
  }, [enabled, stage])

  useEffect(() => {
    if (!active) return undefined

    const timer = window.setTimeout(() => {
      setStage(nextStage[stage])
    }, stageDurations[stage])

    return () => window.clearTimeout(timer)
  }, [active, stage])

  const finish = useCallback(() => setStage('off'), [])

  useLayoutEffect(() => {
    if (!active) return undefined

    const root = document.documentElement
    // Hiding the scrollbar widens the viewport. Pad the page by the exact
    // scrollbar width so the content stays put when the bar returns, and paint
    // the intro across the full width instead of leaving a gutter at the edge.
    const scrollbarWidth = window.innerWidth - root.clientWidth
    root.classList.add('intro-lock')
    if (scrollbarWidth > 0) {
      root.style.setProperty('--intro-scrollbar-width', `${scrollbarWidth}px`)
      root.classList.add('intro-lock--gutter')
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') finish()
    }

    window.addEventListener('keydown', handleKeyDown)

    if (window.scrollY !== 0) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    return () => {
      root.classList.remove('intro-lock', 'intro-lock--gutter')
      root.style.removeProperty('--intro-scrollbar-width')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [active, finish])

  return {
    active,
    className: active ? `is-intro intro-stage-${stage}` : '',
  }
}
