import { useEffect } from 'react'
import { ArrowRight, SparkleIcon } from '../components/Icons'
import { JournalCard } from '../components/JournalCard'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { WaveField } from '../components/WaveField'
import { blogPosts, featuredPost, latestPosts } from '../data/blog'
import { courses } from '../data/courses'
import { Link } from '../router'
import './BlogPage.css'

const topicOrder = ['Career', 'AI & Data', 'Security', 'Marketing', 'Embedded']
const fieldCountWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six']

const journalTopics = topicOrder
  .map((label) => ({
    label,
    count: blogPosts.filter((post) => post.category === label).length,
  }))
  .filter((topic) => topic.count > 0)

const fieldCountLabel =
  fieldCountWords[journalTopics.length] ?? String(journalTopics.length)

export function BlogPage() {
  useEffect(() => {
    document.title = 'Yuvexa Journal — Notes on Skills and Careers'
  }, [])

  return (
    <>
      <div className="page blog-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell blog-main">
          <section className="blog-hero" aria-labelledby="blog-hero-title">
            <div className="blog-hero__copy">
              <div className="eyebrow-pill">
                <SparkleIcon className="eyebrow-pill__icon" />
                <span>The Yuvexa Journal</span>
              </div>

              <h1 className="blog-hero__title" id="blog-hero-title">
                <span>Notes on skills,</span>
                <em>work, and what’s next.</em>
              </h1>

              <p className="blog-hero__description">
                Practical explainers and career notes on AI, data, security, marketing,
                and embedded systems—written to help you choose a direction and learn
                with intent.
              </p>
            </div>

            <aside className="journal-index" aria-label="Topics in the journal">
              <header className="journal-index__head">
                <p className="journal-index__label">Topics in the journal</p>
                <span className="journal-index__fields">
                  {String(journalTopics.length).padStart(2, '0')} fields
                </span>
              </header>

              <div className="journal-index__lead">
                <span className="journal-index__total">
                  {String(blogPosts.length).padStart(2, '0')}
                </span>
                <p className="journal-index__lead-copy">
                  articles to read across {fieldCountLabel} fields of work.
                </p>
              </div>

              <ul className="journal-index__list">
                {journalTopics.map((topic) => (
                  <li className="journal-index__row" key={topic.label}>
                    <span className="journal-index__name">{topic.label}</span>
                    <span className="journal-index__count">
                      {String(topic.count).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="journal-index__footer">
                <p className="journal-index__note">
                  Start with the career guide, or jump into the field you want to explore.
                </p>
                <a className="journal-index__link" href="#latest">
                  Browse the latest notes
                  <ArrowRight />
                </a>
              </div>
            </aside>

            <div className="blog-hero__wave" aria-hidden="true">
              <WaveField />
            </div>
          </section>

          <section className="blog-featured" aria-labelledby="featured-story-title">
            <div className="blog-featured__head">
              <p className="journal-kicker">Featured story</p>
              <p className="blog-featured__note">
                Start here if you are deciding where to focus.
              </p>
            </div>

            <Link className="featured-story" href={`/blog/${featuredPost.slug}`}>
              <div className="featured-story__media">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.imageAlt}
                  width="1200"
                  height="800"
                  loading="eager"
                />
                <span className="featured-story__badge">{featuredPost.category}</span>
              </div>

              <div className="featured-story__body">
                <p className="featured-story__meta">
                  <span className="featured-story__flag">Featured</span>
                  <span>{featuredPost.kind}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime}</span>
                </p>

                <h2 className="featured-story__title" id="featured-story-title">
                  {featuredPost.title}
                </h2>

                <p className="featured-story__excerpt">{featuredPost.excerpt}</p>

                <span className="featured-story__cta">
                  Read the article
                  <span className="featured-story__arrow" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </span>
              </div>
            </Link>
          </section>

          <section className="blog-latest" id="latest" aria-labelledby="latest-title">
            <header className="blog-latest__head">
              <div>
                <p className="journal-kicker">Latest notes</p>

                <h2 className="blog-latest__title" id="latest-title">
                  <span>More from</span>
                  <em>the journal.</em>
                </h2>
              </div>

              <p className="blog-latest__aside">
                Short, practical reads on AI, data, security, marketing, and embedded
                systems—written to connect core topics with the work behind them.
              </p>
            </header>

            <div className="blog-grid">
              {latestPosts.map((post) => (
                <JournalCard key={post.slug} post={post} />
              ))}
            </div>
          </section>

          <section className="blog-domains" aria-labelledby="blog-domains-title">
            <div className="blog-domains__copy">
              <p className="journal-kicker">Behind the notes</p>

              <h2 className="blog-domains__title" id="blog-domains-title">
                <span>Explore the</span>
                <em>career domains.</em>
              </h2>

              <p className="blog-domains__note">
                Every note connects back to topics students practise across the six
                specialized career domains in our catalog.
              </p>
            </div>

            <ul className="blog-domain-list">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link className="blog-domain-link" href={`/courses#${course.slug}`}>
                    <span className="blog-domain-link__number">{course.number}</span>
                    <span className="blog-domain-link__name">{course.title}</span>
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="page-closing blog-closing">
            <p>Ready to turn a topic into a skill?</p>
            <Link className="button button--dark page-closing__button" href="/courses">
              Explore the courses
              <ArrowRight className="button__arrow" />
            </Link>
          </div>
        </main>
      </div>

      <SiteFooter isHome={false} variant="blog" />
    </>
  )
}
