import { useState } from 'react'
import { Link } from 'react-router-dom'

const expectItems = [
  'A Starter opens the circle.',
  'Guidelines are read at the beginning.',
  'People can share or pass.',
  'We listen without fixing.',
  'We protect privacy.',
  'We close with grounding and care.',
]

export default function Meetings() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', why: '', interest: '' })

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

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
            <Link to="#invite" className="btn btn-primary">Request an Invite</Link>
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

          {/* Invite form */}
          <span className="section-label" id="invite">Request an invite</span>
          <h2>Come as you are.</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '2rem' }}>
            Fill this out and someone from the circle will be in touch.
          </p>

          {submitted ? (
            <div className="form-success" role="alert">
              <strong>Thank you.</strong> This prototype form is not connected yet,
              but your interest has been noted for the site preview.
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ maxWidth: '520px' }} noValidate>
              <div className="form-group">
                <label htmlFor="m-name">Name or alias</label>
                <input
                  id="m-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Whatever you are comfortable using"
                />
              </div>
              <div className="form-group">
                <label htmlFor="m-email">Email</label>
                <input
                  id="m-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="m-why">What brings you here?</label>
                <textarea
                  id="m-why"
                  name="why"
                  value={form.why}
                  onChange={handleChange}
                  placeholder="Share as much or as little as you like."
                />
              </div>
              <div className="form-group">
                <label htmlFor="m-interest">I am interested in…</label>
                <select
                  id="m-interest"
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                >
                  <option value="">Select one</option>
                  <option value="attending">Attending a circle</option>
                  <option value="starting">Starting a circle</option>
                  <option value="both">Both</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Submit</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
