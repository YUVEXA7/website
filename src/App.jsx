import { Route, Routes } from 'react-router-dom'
import {
  AiIcon,
  ArrowRight,
  CodeIcon,
  LayersIcon,
  SparkleIcon,
} from './components/Icons'
import { PageBackground } from './components/PageBackground'
import { SiteHeader } from './components/SiteHeader'
import { VisionPage } from './pages/VisionPage'
import heroArtwork from './assets/hero-artwork.png'

const services = [
  {
    title: 'Product Development',
    description: 'Web & mobile apps people love.',
    Icon: CodeIcon,
  },
  {
    title: 'AI Solutions',
    description: 'Custom AI tools for real use cases.',
    Icon: AiIcon,
  },
  {
    title: 'Business Platforms',
    description: 'SaaS, CRM & digital transformation.',
    Icon: LayersIcon,
  },
]

function HeroArt() {
  return (
    <div className="hero-art">
      <img className="hero-art__image" src={heroArtwork} alt="" draggable="false" />
    </div>
  )
}

function HomePage() {
  return (
    <div className="page" id="top">
      <PageBackground />
      <SiteHeader />

      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow-pill">
              <SparkleIcon className="eyebrow-pill__icon" />
              <span>Digital&nbsp; ·&nbsp; AI&nbsp; ·&nbsp; SaaS&nbsp; ·&nbsp; Mobile</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span>Building Digital</span>
              <span>Products for</span>
              <span>Real-World Impact</span>
            </h1>

            <p className="hero-description">
              We design, build, and scale web and mobile products
              <br className="hero-description__break" />
              for startups, enterprises, and forward-thinking businesses.
            </p>

            <div className="hero-ctas">
              <a className="button button--dark button--primary" href="#contact">
                Get Started
                <ArrowRight className="button__arrow" />
              </a>
              <a className="button button--outline button--secondary" href="#services">
                Our Solutions
              </a>
            </div>
          </div>

          <HeroArt />
        </section>

        <section className="services" id="services" aria-label="What we do">
          <div className="services__grid">
            {services.map(({ title, description, Icon }) => (
              <article className="service" key={title}>
                <div className="service__icon">
                  <Icon className="service__icon-glyph" />
                </div>
                <div className="service__copy">
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/vision" element={<VisionPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

export default App
