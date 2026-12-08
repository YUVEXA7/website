import { BrandMark, LogoLockup } from './BrandLogo'
import './HeroIntro.css'

export function HeroIntro({ active, stage, onSkip }) {
  if (!active) return null

  return (
    <>
      <div className="intro-veil" aria-hidden="true">
        <BrandMark className="intro-veil__mark" />
      </div>

      <div className="intro-logo" aria-hidden="true">
        <div className="intro-logo__inner">
          <LogoLockup className="intro-logo__lockup" />
          <p className="intro-logo__tagline">
            Learn&nbsp; ·&nbsp; Build&nbsp; ·&nbsp; Get placed
          </p>
        </div>
      </div>

      <button
        className="intro-skip"
        type="button"
        onClick={onSkip}
        tabIndex={stage === 'expand' ? -1 : 0}
      >
        Skip intro
      </button>
    </>
  )
}
