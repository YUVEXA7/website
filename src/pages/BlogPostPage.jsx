import { useEffect } from 'react'
import { ArrowRight } from '../components/Icons'
import { JournalCard } from '../components/JournalCard'
import { PageBackground } from '../components/PageBackground'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { getPostBySlug, getRelatedPosts } from '../data/blog'
import { Link } from '../router'
import './BlogPostPage.css'

export function BlogPostPage({ slug }) {
  const post = getPostBySlug(slug)

  useEffect(() => {
    document.title = post
      ? `${post.title} — Yuvexa Journal`
      : 'Article not found — Yuvexa Journal'
  }, [post])

  if (!post) {
    return (
      <>
        <div className="page post-page" id="top">
          <PageBackground />
          <SiteHeader homeHref="/" contactHref="#contact" />

          <main className="shell post-main">
            <section className="post-missing" aria-labelledby="post-missing-title">
              <p className="journal-kicker">Yuvexa Journal</p>

              <h1 id="post-missing-title">We couldn&rsquo;t find that article.</h1>

              <p>
                The link may be out of date. Browse the journal for career guides and
                practical explainers on AI, data, security, marketing, and embedded systems.
              </p>

              <div className="post-missing__actions">
                <Link className="button button--dark" href="/blog">
                  Back to the journal
                  <ArrowRight className="button__arrow" />
                </Link>
                <Link className="button button--outline" href="/courses">
                  Explore the courses
                </Link>
              </div>
            </section>
          </main>
        </div>

        <SiteFooter isHome={false} variant="blog" />
      </>
    )
  }

  const sections = []
  const blocks = post.body.map((block) => {
    if (block.type !== 'h2') return block

    const id = `section-${sections.length + 1}`
    sections.push({ id, text: block.text })
    return { ...block, id }
  })

  const related = getRelatedPosts(post, 3)

  return (
    <>
      <div className="page post-page" id="top">
        <PageBackground />
        <SiteHeader homeHref="/" contactHref="#contact" />

        <main className="shell post-main">
          <article className="post-article">
            <header className="post-header">
              <div className="post-header__top">
                <Link className="post-back" href="/blog">
                  <span className="post-back__icon" aria-hidden="true">
                    <ArrowRight />
                  </span>
                  Back to the journal
                </Link>

                <p className="post-header__meta">
                  <span className="post-category">{post.category}</span>
                  <span>{post.kind}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </p>
              </div>

              <h1 className="post-title">{post.title}</h1>

              <p className="post-excerpt">{post.excerpt}</p>
            </header>

            <figure className="post-cover">
              <img
                src={post.image}
                alt={post.imageAlt}
                width="1200"
                height="800"
                loading="eager"
              />
            </figure>

            <div className="post-layout">
              <aside className="post-aside" aria-label="Article navigation">
                <nav className="post-toc" aria-label="In this article">
                  <p className="post-toc__label">In this article</p>

                  <ol>
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`}>
                          <span className="post-toc__number">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{section.text}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="post-aside__note">
                  <p className="post-toc__label">Yuvexa Journal</p>
                  <p>Practical notes that connect core topics to the work behind them.</p>
                  <Link className="post-aside__link" href="/blog">
                    All articles
                    <ArrowRight />
                  </Link>
                </div>
              </aside>

              <div className="post-content">
                <div className="post-body">
                  {blocks.map((block, index) => {
                    if (block.type === 'lead') {
                      return (
                        <p className="post-body__lead" key={index}>
                          {block.text}
                        </p>
                      )
                    }

                    if (block.type === 'h2') {
                      return (
                        <h2 id={block.id} key={index}>
                          {block.text}
                        </h2>
                      )
                    }

                    if (block.type === 'ul') {
                      return (
                        <ul key={index}>
                          {block.items.map((item, itemIndex) => (
                            <li key={itemIndex}>{item}</li>
                          ))}
                        </ul>
                      )
                    }

                    if (block.type === 'note') {
                      return (
                        <aside className="post-note" key={index}>
                          <span className="post-note__label">Key takeaway</span>
                          <p>{block.text}</p>
                        </aside>
                      )
                    }

                    return <p key={index}>{block.text}</p>
                  })}
                </div>

                <div className="post-end">
                  <p>Filed under {post.category}</p>
                  <Link className="post-end__link" href="/blog">
                    Back to the journal
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {related.length > 0 && (
            <section className="post-related" aria-labelledby="post-related-title">
              <header className="post-related__head">
                <div>
                  <p className="journal-kicker">Keep reading</p>

                  <h2 className="post-related__title" id="post-related-title">
                    More from <em>the journal.</em>
                  </h2>
                </div>

                <Link className="post-related__all" href="/blog">
                  View all articles
                  <ArrowRight />
                </Link>
              </header>

              <div className="post-related__grid">
                {related.map((item) => (
                  <JournalCard key={item.slug} post={item} />
                ))}
              </div>
            </section>
          )}

          <div className="page-closing post-closing">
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
