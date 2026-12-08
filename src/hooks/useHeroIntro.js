import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

const stageDurations = {
  logo: 1100,
  frame: 700,
  expand: 1100,
}

const nextStage = {
  logo: 'frame',
  frame: 'expand',
  expand: 'off',
}

function canPlayIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (window.location.hash) return false
  if (window.scrollY > 2) return false
  return true
}

export function useHeroIntro(revealRef) {
  const [stage, setStage] = useState(() => (canPlayIntro() ? 'logo' : 'off'))
  const [pageStyle, setPageStyle] = useState(null)
  const [ready, setReady] = useState(false)
  const active = stage !== 'off'

  const measure = useCallback(() => {
    if (!active) return

    const reveal = revealRef.current
    if (!reveal) return

    const width = reveal.offsetWidth
    const height = reveal.offsetHeight
    if (!width || !height) return

    // Walk the layout offset chain instead of using getBoundingClientRect:
    // during the intro the opening page sits inside the scaled reveal, so its
    // client rect no longer describes its real, untransformed position.
    let top = 0
    let node = reveal
    while (node) {
      top += node.offsetTop
      node = node.offsetParent
    }
    const centerY = top + height / 2 - window.scrollY

    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    const targetWidth =
      viewportWidth >= 1024
        ? Math.min(520, viewportWidth * 0.35)
        : viewportWidth >= 640
          ? Math.min(400, viewportWidth * 0.48)
          : Math.min(260, viewportWidth * 0.68)
    const maxHeight = viewportHeight * 0.72

    const scale = Math.min(targetWidth / width, maxHeight / height, 0.72)
    const shift = viewportHeight / 2 - centerY

    setPageStyle({
      '--intro-scale': scale.toFixed(4),
      '--intro-shift': `${shift.toFixed(1)}px`,
    })
    setReady(true)
  }, [active, revealRef])

  useLayoutEffect(() => {
    if (!active) return undefined

    measure()
    const onResize = () => measure()
    window.addEventListener('resize', onResize)

    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure()
      })
    }

    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
    }
  }, [active, measure])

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
    ready,
    pageStyle,
    finish,
    className: active && ready ? `is-intro intro-stage-${stage}` : '',
  }
}
