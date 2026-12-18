import { ArrowRight } from './Icons'
import './VisionSection.css'

const pillars = [
  {
    number: '01',
    title: 'Focus',
    copy: 'Learn what the industry uses today, not what was written in a syllabus years ago.',
  },
  {
    number: '02',
    title: 'Build',
    copy: 'Replace theory-heavy memorization with hands-on projects that mirror real workplace tasks.',
  },
  {
    number: '03',
    title: 'Launch',
    copy: 'Move steadily from curiosity to competence, and from campus to career.',
  },
]

export function VisionSection() {
  return (
    <section className="vision-section" id="vision" aria-labelledby="vision-title">
      <div className="vision-intro">
        <p className="vision-kicker">Our vision</p>

        <div className="vision-intro__grid">
          <h2 className="vision-title" id="vision-title">
            <span>Built for the world</span>
            <em>after campus.</em>
          </h2>

          <div className="vision-intro__aside">
            <p className="vision-description">
              Academic scores open the door to an interview. Real skills win the
              offer. We exist to make sure students graduate with both.
            </p>
            <a className="vision-link" href="#contact">
              Start a conversation
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>

      <div className="vision-pillars" aria-label="Three pillars">
        {pillars.map((pillar) => (
          <article className="vision-pillar" key={pillar.number}>
            <span className="vision-pillar__number">{pillar.number}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
