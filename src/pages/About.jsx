export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">About</span>
          <h1>Where this came from.</h1>
          <p>Not a program. A conversation that kept happening.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p>
            Ex-Fundies Circle began from conversations among people who left Mormon
            fundamentalism and realized how badly they needed community when they left.
          </p>
          <p>
            There was no neutral place to land. Therapy felt clinical. Other support
            groups felt like trading one belief system for another. Family was often
            the source of the hurt. And so people processed alone, or not at all.
          </p>
          <p>
            This circle grew out of that gap.
          </p>

          <div style={{ margin: '2.5rem 0', padding: '1.5rem', background: 'var(--accent-pale)', borderLeft: '3px solid var(--accent-light)', borderRadius: 'var(--radius)' }}>
            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text)', maxWidth: '58ch' }}>
              "We are not here to tell people what to believe next. We are here to
              make sure they do not have to process it alone."
            </p>
          </div>

          <h2 style={{ marginBottom: '1.25rem' }}>Who the circle is for</h2>

          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', maxWidth: '58ch' }}>
            {[
              'Many of us left without a safe landing place.',
              'Some of us left decades ago.',
              'Some are just leaving now.',
              'Some were raised in it.',
              'Some are family members trying to understand.',
            ].map(line => (
              <li key={line} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent-light)', fontSize: '1.2rem', lineHeight: '1.6', flexShrink: 0 }}>◦</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <p style={{ marginTop: '2rem' }}>
            The circle is for processing, not persuading. Whatever you believed, whatever
            you believe now, whatever you are still figuring out — there is room for you here.
          </p>
          <p>
            You do not need to have left in order to participate. You do not need to know
            what you believe. You do not need to be ready to talk. Listening is enough.
          </p>
        </div>
      </section>
    </>
  )
}
