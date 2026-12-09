import { useEffect, useRef } from 'react'
import heroArtwork from '../assets/hero-artwork.webp'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function HeroArt() {
  const rootRef = useRef(null)

  // Pause the idle float while the hero is off-screen.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    if (!('IntersectionObserver' in window)) {
      root.dataset.inview = 'true'
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        root.dataset.inview = String(entry.isIntersecting)
      },
      { threshold: 0.12 },
    )
    observer.observe(root)

    return () => observer.disconnect()
  }, [])

  function canTilt() {
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      window.innerWidth > 900
    )
  }

  function handlePointerMove(event) {
    const root = rootRef.current
    if (!root || !canTilt()) return

    const rect = root.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const px = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1)
    const py = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1)

    root.classList.add('is-tilting')
    root.style.setProperty('--art-ry', `${(px * 4.5).toFixed(2)}deg`)
    root.style.setProperty('--art-rx', `${(-py * 3.5).toFixed(2)}deg`)
    root.style.setProperty('--art-sx', `${(px * 12).toFixed(1)}px`)
    root.style.setProperty('--art-sy', `${(py * 8).toFixed(1)}px`)
    root.style.setProperty('--art-lx', `${(px * 48).toFixed(1)}px`)
    root.style.setProperty('--art-ly', `${(py * 36).toFixed(1)}px`)
    root.style.setProperty('--art-light', '0.55')
  }

  function handlePointerLeave() {
    const root = rootRef.current
    if (!root) return

    root.classList.remove('is-tilting')
    root.style.setProperty('--art-ry', '0deg')
    root.style.setProperty('--art-rx', '0deg')
    root.style.setProperty('--art-sx', '0px')
    root.style.setProperty('--art-sy', '0px')
    root.style.setProperty('--art-lx', '0px')
    root.style.setProperty('--art-ly', '0px')
    root.style.setProperty('--art-light', '0')
  }

  return (
    <div
      className="hero-art"
      ref={rootRef}
      data-inview="false"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <img
        className="hero-art__image"
        src={heroArtwork}
        alt=""
        draggable="false"
        fetchPriority="high"
      />
      <span className="hero-art__light" />
    </div>
  )
}
