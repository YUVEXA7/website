import { useEffect, useRef } from 'react'
import { BRAND_MARK_PATH } from './BrandLogo'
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
      <div className="hero-art__y">
        <svg className="hero-art__y-svg" viewBox="0 0 1452 1292" focusable="false">
          <path
            className="hero-art__y-stroke hero-art__y-stroke--left"
            pathLength={100}
            d="M539 526 L609 649"
          />
          <path
            className="hero-art__y-stroke hero-art__y-stroke--main"
            pathLength={100}
            d="M641 862 L644 850 L647 832 L649 814 L652 796 L655 778 L659 760 L664 742 L672 724 L681 706 L691 688 L703 670 L717 652 L732 634 L752 613 L770 595 L788 577 L806 559 L824 541 L840 522"
          />
          <path
            className="hero-art__y-mark"
            transform="matrix(0.8912 0.1253 -0.1253 0.8912 485.13 405.919)"
            fill="#432b1a"
            d={BRAND_MARK_PATH}
          />
        </svg>
      </div>
      <span className="hero-art__light" />
    </div>
  )
}
