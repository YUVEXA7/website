import { ArrowRight } from './Icons'
import './VisionSection.css'

const values = [
  {
    number: '01',
    title: 'Clarity',
    copy: 'We show students exactly what to learn, why it matters, and what comes next.',
  },
  {
    number: '02',
    title: 'Craft',
    copy: 'We teach through real work, so skills are practiced, not just watched.',
  },
  {
    number: '03',
    title: 'Momentum',
    copy: 'We keep learners moving—from first lesson to first offer.',
  },
]

const path = [
  {
    step: 'Today',
    title: 'Teach the skills.',
    copy: 'Give every student a clear, practical path into an in-demand role.',
  },
  {
    step: 'Next',
    title: 'Prove the skills.',
    copy: 'Help them build projects and experience employers can actually see.',
  },
  {
    step: 'Beyond',
    title: 'Open the doors.',
    copy: 'Support every learner through interviews, referrals, and their first offer.',
  },
]

export function VisionSection() {
  return (
    <section className="vision-section" id="vision" aria-labelledby="vision-title">
      <div className="vision-intro">
        <p className="vision-kicker">Our vision</p>

        <div className="vision-intro__grid">
          <h2 className="vision-title" id="vision-title">
            <span>A world where</span>
            <span>talent meets</span>
            <em>opportunity.</em>
          </h2>

          <div className="vision-intro__aside">
            <p className="vision-description">
              We imagine a future where a student&apos;s background doesn&apos;t decide
              their future—where the right skills, real experience, and the right support
              can open doors anywhere.
            </p>
            <a className="vision-link" href="#contact">
              Start a conversation
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>

      <div className="vision-values" aria-label="What we value">
        {values.map((value) => (
          <article className="vision-value" key={value.number}>
            <span className="vision-value__number">{value.number}</span>
            <h3>{value.title}</h3>
            <p>{value.copy}</p>
          </article>
        ))}
      </div>

      <div className="vision-belief">
        <p className="vision-section-label">The belief</p>
        <div>
          <p className="vision-statement">
            The next generation of talent won&apos;t be defined by where they start.
            They&apos;ll be defined by what they can <strong>prove</strong>.
          </p>
          <p className="vision-note">
            That&apos;s the standard we build every program around—skills students can
            demonstrate and employers can trust.
          </p>
        </div>
      </div>

      <div className="vision-path" aria-labelledby="path-title">
        <div className="vision-path__head">
          <p className="vision-section-label">Where we&apos;re going</p>
          <h3 id="path-title">A longer view.</h3>
        </div>

        <div className="vision-path__grid">
          {path.map((item) => (
            <article className="vision-path__item" key={item.step}>
              <span className="vision-path__step">{item.step}</span>
              <h4>{item.title}</h4>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="vision-closing">
        <p>Your next chapter starts here.</p>
        <a className="button button--dark vision-closing__button" href="#contact">
          Get started
          <ArrowRight className="button__arrow" />
        </a>
      </div>
    </section>
  )
}
