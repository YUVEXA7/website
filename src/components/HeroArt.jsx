import { useCallback, useEffect, useRef } from 'react'
import heroArtwork from '../assets/hero-artwork.webp'

const ART_WIDTH = 1452
const ART_HEIGHT = 1292
const ART_ASPECT = ART_HEIGHT / ART_WIDTH
const IMAGE_WIDTH_RATIO = 1.1372
const IMAGE_LEFT_RATIO = -0.0613
const IMAGE_TOP_RATIO = -0.0346

// The four extended corners of the tile's front face, in artwork pixels. The
// corners are the intersections of the straight edges, before the rounding.
const TILE_QUAD = [
  [393, 244],
  [1169, 202],
  [1078, 1057],
  [196, 1031],
]
const TILE_CENTER = [677.5, 643]
const IDENTITY_MATRIX = '1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value * value * value : 1 - (-2 * value + 2) ** 3 / 2
}

// Solve the 3x3 homography that maps the four source points onto the four
// destination points. Returned row-major with h22 fixed to 1.
function solveHomography(src, dst) {
  const a = []
  const b = []

  for (let i = 0; i < 4; i += 1) {
    const [x, y] = src[i]
    const [u, v] = dst[i]
    a.push([x, y, 1, 0, 0, 0, -u * x, -u * y])
    b.push(u)
    a.push([0, 0, 0, x, y, 1, -v * x, -v * y])
    b.push(v)
  }

  for (let i = 0; i < 8; i += 1) {
    let pivot = i
    for (let row = i + 1; row < 8; row += 1) {
      if (Math.abs(a[row][i]) > Math.abs(a[pivot][i])) pivot = row
    }

    if (pivot !== i) {
      ;[a[i], a[pivot]] = [a[pivot], a[i]]
      ;[b[i], b[pivot]] = [b[pivot], b[i]]
    }

    const divisor = a[i][i]
    for (let col = i; col < 8; col += 1) a[i][col] /= divisor
    b[i] /= divisor

    for (let row = 0; row < 8; row += 1) {
      if (row === i) continue
      const factor = a[row][i]
      if (!factor) continue
      for (let col = i; col < 8; col += 1) a[row][col] -= factor * a[i][col]
      b[row] -= factor * b[i]
    }
  }

  return [b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], 1]
}

function multiply3(a, b) {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ]
}

function toCssMatrix3d(matrix) {
  return [
    matrix[0],
    matrix[3],
    0,
    matrix[6],
    matrix[1],
    matrix[4],
    0,
    matrix[7],
    0,
    0,
    1,
    0,
    matrix[2],
    matrix[5],
    0,
    matrix[8],
  ]
    .map((value) => (Math.abs(value) < 1e-6 ? 0 : value))
    .join(',')
}

export function HeroArt({ introDone = false }) {
  const rootRef = useRef(null)
  const imageRef = useRef(null)
  const yRef = useRef(null)
  const geometryRef = useRef(null)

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

  // Move the hero tile from its slot in the hero to a centered, upright
  // backdrop as the page scrolls. The tile is a baked perspective image, so
  // the motion is driven by a four-corner homography rather than a simple
  // rotate/scale: the four corners of the tile are eased from where they sit
  // in the hero to the corners of an axis-aligned square in the viewport.
  // The homography is applied to the image itself (and the drawn Y), because
  // transforming an ancestor would isolate the multiply blend.
  const updateBackdrop = useCallback(() => {
    const geometry = geometryRef.current
    const root = rootRef.current
    const image = imageRef.current
    const y = yRef.current
    if (!geometry || !root || !image || !y) return

    const progress = clamp(
      (window.scrollY - geometry.start) / Math.max(1, geometry.end - geometry.start),
      0,
      1,
    )
    const eased = easeInOutCubic(progress)
    const fade = clamp((eased - 0.45) / 0.55, 0, 1)

    if (progress <= 0) {
      root.classList.remove('is-scrolled')
      root.dataset.scrolled = 'false'
      root.style.setProperty('--art-scroll-matrix', IDENTITY_MATRIX)
      image.style.removeProperty('opacity')
      y.style.removeProperty('opacity')
      return
    }

    root.classList.add('is-scrolled')
    root.dataset.scrolled = 'true'

    if (root.classList.contains('is-tilting')) {
      root.classList.remove('is-tilting')
      root.style.setProperty('--art-rx', '0deg')
      root.style.setProperty('--art-ry', '0deg')
      root.style.setProperty('--art-sx', '0px')
      root.style.setProperty('--art-sy', '0px')
      root.style.setProperty('--art-lx', '0px')
      root.style.setProperty('--art-ly', '0px')
      root.style.setProperty('--art-light', '0')
    }

    image.style.opacity = String(1 - fade * 0.36)
    // Keep the drawn Y on the tile as it becomes the backdrop. It settles to
    // a quiet watermark instead of disappearing.
    y.style.opacity = String(1 - fade * 0.65)

    // Where the image's border box sits right now, before any scroll morph.
    const naturalLeft = geometry.imageLeftDoc
    const naturalTop = geometry.imageTopDoc - window.scrollY

    // The upright square the tile's four corners are heading towards. This is
    // expressed relative to the image's current natural position so the
    // homography can be applied in the image's own coordinate space.
    const half = geometry.targetSize / 2
    const targetQuad = [
      [geometry.targetCenter.x - half - naturalLeft, geometry.targetCenter.y - half - naturalTop],
      [geometry.targetCenter.x + half - naturalLeft, geometry.targetCenter.y - half - naturalTop],
      [geometry.targetCenter.x + half - naturalLeft, geometry.targetCenter.y + half - naturalTop],
      [geometry.targetCenter.x - half - naturalLeft, geometry.targetCenter.y + half - naturalTop],
    ]

    const currentQuad = geometry.srcQuad.map(([x, yValue], index) => [
      x + (targetQuad[index][0] - x) * eased,
      yValue + (targetQuad[index][1] - yValue) * eased,
    ])

    const h = solveHomography(geometry.srcQuad, currentQuad)
    const homography = [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1]

    // transform-origin is the tile's centre. Fold it into the matrix so the
    // browser's own origin translation cancels out.
    const { x: originX, y: originY } = geometry.origin
    const fromOrigin = [1, 0, -originX, 0, 1, -originY, 0, 0, 1]
    const toOrigin = [1, 0, originX, 0, 1, originY, 0, 0, 1]
    const matrix = multiply3(multiply3(fromOrigin, homography), toOrigin)

    root.style.setProperty('--art-scroll-matrix', toCssMatrix3d(matrix))
  }, [])

  const setupBackdrop = useCallback(() => {
    const root = rootRef.current
    const image = imageRef.current
    const y = yRef.current
    if (!root || !image || !y) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      geometryRef.current = null
      root.dataset.scrolled = 'false'
      root.classList.remove('is-scrolled')
      root.style.removeProperty('--art-scroll-matrix')
      image.style.removeProperty('transform-origin')
      image.style.removeProperty('opacity')
      y.style.removeProperty('transform-origin')
      y.style.removeProperty('opacity')
      return
    }

    const rect = root.getBoundingClientRect()
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    const imageWidth = rect.width * IMAGE_WIDTH_RATIO
    const imageHeight = imageWidth * ART_ASPECT
    const imageLeftDoc = rect.left + rect.width * IMAGE_LEFT_RATIO
    const imageTopDoc = rect.top + window.scrollY + rect.height * IMAGE_TOP_RATIO

    const scaleX = imageWidth / ART_WIDTH
    const scaleY = imageHeight / ART_HEIGHT
    const origin = {
      x: TILE_CENTER[0] * scaleX,
      y: TILE_CENTER[1] * scaleY,
    }
    const srcQuad = TILE_QUAD.map(([x, yValue]) => [x * scaleX, yValue * scaleY])

    const isMobile = viewportWidth <= 900
    const targetSize = isMobile
      ? Math.min(340, Math.max(240, viewportWidth * 0.72))
      : Math.min(540, Math.max(360, Math.min(viewportWidth * 0.4, viewportHeight * 0.58)))
    const targetCenter = {
      x: viewportWidth / 2,
      y: viewportHeight * 0.52,
    }

    const artTop = rect.top + window.scrollY
    let start
    let end

    if (isMobile) {
      // On mobile the art sits below the copy, so the morph starts as the art
      // comes up into view instead of at the very top of the page.
      start = Math.max(0, artTop - viewportHeight * 0.8)
      end = Math.max(start + viewportHeight * 0.45, artTop - viewportHeight * 0.15)
    } else {
      start = 0
      end = Math.min(Math.max(480, viewportHeight * 0.52), 680)
    }

    geometryRef.current = {
      srcQuad,
      origin,
      imageLeftDoc,
      imageTopDoc,
      start,
      end,
      targetSize,
      targetCenter,
    }

    image.style.transformOrigin = `${origin.x}px ${origin.y}px`
    y.style.transformOrigin = `${origin.x}px ${origin.y}px`
    updateBackdrop()
  }, [updateBackdrop])

  useEffect(() => {
    if (!introDone) return undefined
    const root = rootRef.current
    if (!root) return undefined

    setupBackdrop()

    let frame = 0
    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        updateBackdrop()
      })
    }
    const handleResize = () => {
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
      setupBackdrop()
    }

    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', handleResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [introDone, setupBackdrop, updateBackdrop])

  function canTilt() {
    const root = rootRef.current
    return (
      root?.dataset.scrolled !== 'true' &&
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
      data-scrolled="false"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <img
        className="hero-art__image"
        ref={imageRef}
        src={heroArtwork}
        alt=""
        draggable="false"
        fetchPriority="high"
      />
      <div className="hero-art__y" ref={yRef}>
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
