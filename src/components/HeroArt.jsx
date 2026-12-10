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
      <div className="hero-art__y">
        <svg className="hero-art__y-svg" viewBox="0 0 1452 1292" focusable="false">
          <defs>
            <mask
              id="hero-y-branch-reveal"
              maskUnits="userSpaceOnUse"
              maskContentUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="240"
              height="300"
            >
              <path
                className="hero-art__y-branch-reveal"
                pathLength={100}
                d="M60 67 L205 253"
              />
            </mask>
          </defs>
          <g transform="matrix(0.848286 0.034812 -0.034812 0.848286 477.354876 459.449989)">
            <path
              className="hero-art__y-branch"
              mask="url(#hero-y-branch-reveal)"
              d="M140.39,233.75 C122.26,215.46 87.64,179.43 63.46,153.67 C26.77,114.58 18.89,105.68 15.83,99.84 C11.62,91.83 9.45,81.35 10.37,73.53 C11.76,61.65 17.89,49.88 26.89,41.79 C33.67,35.69 40.81,32.27 50.88,30.28 C58.33,28.82 59.67,28.82 67.19,30.30 C83.41,33.49 83.66,33.69 127.79,78.32 C209.70,161.16 217.33,168.95 219.14,171.69 C220.31,173.48 220.99,176.32 220.99,179.51 C221.00,183.99 220.25,185.71 213.81,196.01 C206.04,208.43 188.86,239.06 180.00,256.28 C176.97,262.16 174.24,266.98 173.93,266.99 C173.62,266.99 158.52,252.04 140.39,233.75 Z"
            />
          </g>
          <path
            className="hero-art__y-stroke hero-art__y-stroke--main"
            pathLength={100}
            d="M641 862 L644 850 L647 832 L649 814 L652 796 L655 778 L659 760 L664 742 L672 724 L681 706 L691 688 L703 670 L717 652 L732 634 L752 613 L770 595 L788 577 L806 559 L824 541 L840 522"
          />
          <path
            className="hero-art__y-head"
            d="M940 450 L741 495 L889 621 Z"
          />
        </svg>
      </div>
      <span className="hero-art__light" />
    </div>
  )
}
