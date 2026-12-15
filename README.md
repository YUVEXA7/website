# Yuvexa Landing Page

Marketing site for Yuvexa — an edtech company helping students learn in-demand
skills, build real projects, and get placement support.

## Stack

- React 19
- Vite
- Plain CSS
- GSAP + Framer Motion (animation)
- DM Sans + Manrope (variable)

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` — lightweight page routing and scroll/hash handling
- `src/pages/HomePage.jsx` / `CoursesPage.jsx` — landing and course catalog pages
- `src/data/courses.js` — the six catalog domains and their curriculum
- `src/router.jsx` — client-side link handling for `/` and `/courses`
- `src/index.css` — layout, typography, and responsive styles
- `src/components/BrandLogo.jsx` — traced Yuvexa logo artwork
- `src/components/HeroArt.jsx` — hero artwork with settle-in, idle float, pointer tilt, and a Y that writes itself onto the tile
- `src/components/HeroIntro.jsx` — logo intro and bottom-up page reveal
- `src/hooks/useHeroIntro.js` — intro timing, scrollbar-safe scroll lock, and reduced-motion handling
- `src/components/Icons.jsx` — UI and service icons
- `src/assets/hero-artwork.webp` — hero tile artwork
- `src/assets/courses/` — course imagery, with sources in `SOURCES.md`

The production build emits `404.html` alongside `index.html` so static hosts that
use it as a fallback, plus `_redirects` for Netlify-style hosts and `vercel.json`
for Vercel, can serve `/courses` deep links directly.
