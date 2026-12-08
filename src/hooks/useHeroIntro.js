import { useCallback, useEffect, useState } from 'react'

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
  if (window.location.hash) return false
  if (window.scrollY > 2) return false
  return true
}

export function useHeroIntro() {
  const [stage, setStage] = useState(() => (canPlayIntro() ? 'logo' : 'off'))
  const active = stage !== 'off'

  useEffect(() => {
    if (!active) return undefined

    const timer = window.setTimeout(() => {
      setStage(nextStage[stage])
    }, stageDurations[stage])

    return () => window.clearTimeout(timer)
  }, [active, stage])

  const finish = useCallback(() => setStage('off'), [])

  useEffect(() => {
    if (!active) return undefined

    const root = document.documentElement
    // Only reserve a scrollbar gutter when the platform actually lays one out.
    // Overlay scrollbars need no gutter, and forcing one would narrow the page.
    const hasLayoutScrollbar = window.innerWidth - root.clientWidth > 0
    root.classList.add('intro-lock')
    if (hasLayoutScrollbar) root.classList.add('intro-lock--gutter')

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') finish()
    }

    window.addEventListener('keydown', handleKeyDown)

    if (window.scrollY !== 0) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    return () => {
      root.classList.remove('intro-lock', 'intro-lock--gutter')
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [active, finish])

  return {
    active,
    stage,
    finish,
    className: active ? `is-intro intro-stage-${stage}` : '',
  }
}
