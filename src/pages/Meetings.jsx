import InviteButton from '../components/InviteButton'

const expectItems = [
  'A Starter opens the circle.',
  'Guidelines are read at the beginning.',
  'People can share or pass.',
  'We listen without fixing.',
  'We protect privacy.',
  'We close with grounding and care.',
]

export default function Meetings() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <span className="section-label">Meetings</span>
          <h1>Safe Landing Circles</h1>
          <p>
            Peer-led online gatherings for people leaving or recovering from
            high-control religion.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">

          {/* Meeting card */}
          <div className="meeting-card" style={{ marginBottom: '3rem' }}>
            <span className="badge">Online · Invitation-based</span>
            <h3>Safe Landing Circle</h3>
            <ul>
              <li>Online via Zoom</li>
              <li>Weekly schedule coming soon</li>
              <li>Invitation-based</li>
              <li>Privacy-centered</li>
            </ul>
            <InviteButton />
          </div>

          <hr className="divider" style={{ marginBottom: '3rem' }} />

          {/* What to expect */}
          <span className="section-label">What to expect</span>
          <h2>A predictable, gentle structure.</h2>
          <ul className="expect-list" style={{ maxWidth: '52ch' }}>
            {expectItems.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <hr className="divider" style={{ marginTop: '3rem', marginBottom: '3rem' }} />

          {/* Invite CTA */}
          <span className="section-label">Ready when you are</span>
          <h2>Come as you are.</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '1.75rem', maxWidth: '52ch' }}>
            You can share as much or as little as you like. You are welcome to remain
            completely anonymous.
          </p>
          <InviteButton />
        </div>
      </section>
    </>
  )
}
