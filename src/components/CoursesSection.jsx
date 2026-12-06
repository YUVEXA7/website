import { ArrowRight } from './Icons'
import fullStackImage from '../assets/courses/full-stack.webp'
import dataAnalyticsImage from '../assets/courses/data-analytics.webp'
import productDesignImage from '../assets/courses/product-design.webp'
import './CoursesSection.css'

const courses = [
  {
    rank: '01',
    badge: 'Bestseller',
    category: 'Development',
    title: 'Full-Stack Development',
    copy: 'Build and ship production-ready web apps—from interface to database to deploy.',
    tags: ['React', 'Node', 'SQL'],
    meta: '16 weeks · Live cohort',
    image: fullStackImage,
    imageAlt: 'A laptop showing a code editor on a bright desk',
  },
  {
    rank: '02',
    badge: 'Top rated',
    category: 'Data',
    title: 'Data Analytics',
    copy: 'Turn raw data into clear decisions with SQL, Python, and real dashboards.',
    tags: ['SQL', 'Python', 'Power BI'],
    meta: '14 weeks · Live cohort',
    image: dataAnalyticsImage,
    imageAlt: 'Analytics dashboards displayed on a laptop screen',
  },
  {
    rank: '03',
    badge: 'Popular',
    category: 'Design',
    title: 'Product Design',
    copy: 'Design digital products end to end, from first research to polished prototype.',
    tags: ['Figma', 'UX research', 'Prototyping'],
    meta: '12 weeks · Live cohort',
    image: productDesignImage,
    imageAlt: 'Colour swatches and design sketches on a studio desk',
  },
]

export function CoursesSection() {
  return (
    <section className="courses-section" id="courses" aria-labelledby="courses-title">
      <div className="courses-head">
        <div>
          <p className="courses-kicker">Top selling courses</p>

          <h2 className="courses-title" id="courses-title">
            <span>The courses</span>
            <em>students choose most.</em>
          </h2>
        </div>

        <div className="courses-aside">
          <p className="courses-description">
            Three of our most popular tracks. Every one pairs live learning with real
            projects and placement support.
          </p>

          <a className="courses-link" href="#contact">
            Ask about other courses
            <ArrowRight />
          </a>
        </div>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <a
            className="course-card"
            href="#contact"
            key={course.rank}
            aria-labelledby={`course-${course.rank}`}
          >
            <div className="course-card__media">
              <img
                src={course.image}
                alt={course.imageAlt}
                width="960"
                height="720"
                loading="lazy"
              />
              <span className="course-card__rank">{course.rank}</span>
              <span className="course-card__badge">{course.badge}</span>
            </div>

            <div className="course-card__body">
              <p className="course-card__category">{course.category}</p>

              <h3 id={`course-${course.rank}`}>{course.title}</h3>

              <p className="course-card__copy">{course.copy}</p>

              <ul className="course-card__tags" aria-label="Skills covered">
                {course.tags.map((tag) => (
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
          </a>
        ))}
      </div>
    </section>
  )
}
