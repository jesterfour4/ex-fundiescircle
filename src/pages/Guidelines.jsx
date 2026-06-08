const guidelines = [
  'Protect privacy.',
  'Share your own story.',
  'No fixing, preaching, or rescuing.',
  'No pressuring people to believe or not believe anything.',
  'Pass whenever you need.',
  'Use care with details that may overwhelm others.',
  'Respect different stages of belief, grief, anger, and healing.',
  'Starters guide the space, but they are not authorities.',
  'This is peer support, not professional therapy.',
  'If someone is in immediate danger, emergency or crisis resources may be needed.',
]

const sharingSteps = [
  { label: 'Step 1', text: 'Where I have been' },
  { label: 'Step 2', text: 'Where I am now' },
  { label: 'Step 3', text: 'Where I want to be' },
  { label: 'Step 4', text: 'What is working' },
]

export default function Guidelines() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Community guidelines</span>
          <h1>Agreements, not rules.</h1>
          <p>
            These are not rules for controlling people. They are agreements that
            help create safety.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <ol className="guidelines-list" aria-label="Community guidelines">
            {guidelines.map((g, i) => (
              <li key={i}>
                <span className="g-num" aria-hidden="true">{i + 1}</span>
                <span>{g}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <hr className="divider" />

      <section className="section">
        <div className="container">
          <span className="section-label">Suggested sharing guide</span>
          <h2>A framework, not a requirement.</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            If you want to share, this is one way to find your footing.
            You are always welcome to pass.
          </p>
          <div className="sharing-guide">
            {sharingSteps.map(s => (
              <div className="sharing-step" key={s.label}>
                <div className="step-num">{s.label}</div>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
