import { ArrowRight } from './Icons'
import './CareerGuidanceSection.css'

const steps = [
  {
    number: '01',
    title: 'Career mapping',
    copy: 'Start with a 1:1 conversation about your strengths, interests, and the roles worth aiming for.',
  },
  {
    number: '02',
    title: 'Resume & portfolio',
    copy: 'Turn your projects and skills into a story that gets past the first screen.',
  },
  {
    number: '03',
    title: 'Interview practice',
    copy: 'Work through real interview scenarios with honest feedback and focused preparation.',
  },
  {
    number: '04',
    title: 'Offer support',
    copy: 'Navigate applications, referrals, and negotiations with someone in your corner.',
  },
]

export function CareerGuidanceSection() {
  return (
    <section className="career-section" id="career" aria-labelledby="career-title">
      <div className="career-intro">
        <p className="career-kicker">Career guidance</p>

        <h2 className="career-title" id="career-title">
          <span>From learning</span>
          <em>to earning.</em>
        </h2>

        <p className="career-description">
          Every student&apos;s path is different. Our career mentors help you choose a
          direction, tell your story well, and walk into interviews prepared.
        </p>

        <a className="career-link" href="#contact">
          Talk to a mentor
          <ArrowRight />
        </a>
      </div>

      <div className="career-steps">
        {steps.map((step) => (
          <article className="career-step" key={step.number}>
            <span className="career-step__number">{step.number}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
