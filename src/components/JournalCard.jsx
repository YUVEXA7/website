import { ArrowRight } from './Icons'
import { Link } from '../router'
import './JournalCard.css'

export function JournalCard({ post }) {
  return (
    <Link className="journal-card" href={`/blog/${post.slug}`}>
      <div className="journal-card__media">
        <img
          src={post.image}
          alt={post.imageAlt}
          width="1200"
          height="800"
          loading="lazy"
        />
        <span className="journal-card__badge">{post.category}</span>
      </div>

      <div className="journal-card__body">
        <p className="journal-card__meta">
          <span>{post.kind}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </p>

        <h3>{post.title}</h3>

        <p className="journal-card__excerpt">{post.excerpt}</p>

        <span className="journal-card__more">
          Read article
          <span className="journal-card__arrow" aria-hidden="true">
            <ArrowRight />
          </span>
        </span>
      </div>
    </Link>
  )
}
