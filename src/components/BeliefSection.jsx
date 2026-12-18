import './BeliefSection.css'

export function BeliefSection() {
  return (
    <section className="belief-section" id="belief" aria-labelledby="belief-title">
      <p className="belief-label">The belief</p>
      <div>
        <h2 className="belief-statement" id="belief-title">
          Real employability isn&apos;t built in lecture halls. It&apos;s built when
          students actually <strong>build</strong>.
        </h2>
        <p className="belief-note">
          That&apos;s the foundation of every YUVEXA cohort&mdash;hands-on projects
          with industry tools that turn classroom theory into proof of work.
        </p>
      </div>
    </section>
  )
}
