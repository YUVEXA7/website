import { ArrowRight } from './Icons'
import { featuredCourses } from '../data/courses'
import { Link } from '../router'
import './CoursesSection.css'

export function CoursesSection() {
  return (
    <section className="courses-section" id="courses" aria-labelledby="courses-title">
      <div className="courses-head">
        <div>
          <p className="courses-kicker">Featured courses</p>

          <h2 className="courses-title" id="courses-title">
            <span>Three career domains</span>
            <em>to start with.</em>
          </h2>
        </div>

        <div className="courses-aside">
          <p className="courses-description">
            A closer look at three of the six specialized career domains in our catalog.
            Every domain pairs focused curriculum topics with practical work and potential
            roles.
          </p>

          <Link className="courses-link" href="/courses">
            Explore all six domains
            <ArrowRight />
          </Link>
        </div>
      </div>

      <div className="courses-grid">
        {featuredCourses.map((course) => (
          <Link
            className="course-card"
            href={`/courses#${course.slug}`}
            key={course.slug}
            aria-labelledby={`course-${course.number}`}
          >
            <div className="course-card__media">
              <img
                src={course.image}
                alt={course.imageAlt}
                width="960"
                height="720"
                loading="lazy"
              />
              <span className="course-card__rank">{course.number}</span>
              <span className="course-card__badge">{course.badge}</span>
            </div>

            <div className="course-card__body">
              <p className="course-card__category">Career domain {course.number}</p>

              <h3 id={`course-${course.number}`}>{course.title}</h3>

              <p className="course-card__copy">{course.summary}</p>

              <ul className="course-card__tags" aria-label="Skills covered">
                {course.cardTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="course-card__foot">
                <span>{course.meta}</span>
                <span className="course-card__arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
