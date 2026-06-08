import { useState } from 'react'
import { Link } from 'react-router-dom'

const NAVI_URL = 'https://chatgpt.com/g/g-6a2665e7f84c81919fd84c3b21a7ada9-ex-fundies-navigator'

const whatItIs = [
  { title: 'A peer-led circle', body: 'No professional credentials required or implied. People leading people.' },
  { title: 'A place to process', body: 'Space to say things out loud without being fixed, coached, or corrected.' },
  { title: 'A space for former fundamentalists', body: 'Built by and for people who have been inside high-control communities.' },
  { title: 'A community built around listening', body: 'The primary posture here is ears open, judgment set aside.' },
]

const whatItIsNot = [
  { title: 'Not therapy', body: 'We are not licensed professionals. This is not clinical care.' },
  { title: 'Not church', body: 'No doctrine, no dogma, no belief requirements of any kind.' },
  { title: 'Not advice-giving', body: 'We do not tell people what to do with their lives or beliefs.' },
  { title: 'Not another authority structure', body: 'Starters guide the space. They do not govern it.' },
]

const sharingSteps = [
  { label: 'Step 1', text: 'Where I have been' },
  { label: 'Step 2', text: 'Where I am now' },
  { label: 'Step 3', text: 'Where I want to be' },
  { label: 'Step 4', text: 'What is working' },
]

export default function Home() {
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
      {/* ── Hero ── */}
      <section className="section" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <span className="section-label">Ex-Fundies Circle</span>
          <h1 style={{ marginBottom: '1.25rem' }}>
            A safe landing place after high-control religion.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '58ch' }}>
            Peer-led online circles for people leaving Mormon fundamentalism and other
            high-control religious communities. Come as you are. Share if you want.
            Listen if you need.
          </p>
          <div className="gap-row">
            <Link to="/meetings" className="btn btn-primary">Request an Invite</Link>
            <Link to="/guidelines" className="btn btn-outline">Read the Guidelines</Link>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Navi callout — prominent, right after hero ── */}
      <section className="navi-callout">
        <div className="container">
          <div className="navi-callout-inner">
            <div className="navi-callout-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div className="navi-callout-text">
              <p className="navi-callout-heading">Not sure where to start?</p>
              <p className="navi-callout-body">
                Talk to <strong>Navi</strong> — the Ex-Fundies Circle Navigator. Navi can answer
                your questions, help you understand what we do, and guide you toward
                what fits your situation.
              </p>
            </div>
            <a
              href={NAVI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navi"
            >
              Talk to Navi
            </a>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Tagline ── */}
      <div className="tagline-block">
        <div className="container">
          <p>People gather. People share. People listen.</p>
        </div>
      </div>

      {/* ── Intro ── */}
      <section className="section">
        <div className="container">
          <p>
            Ex-Fundies Circle exists for people who did not have a safe place to land
            when they left. Every story is different. Some people still feel spiritual.
            Some do not. Some are angry. Some are grieving. Some are finally breathing
            for the first time. There is room for all of that here.
          </p>
        </div>
      </section>

      <hr className="divider" />

      {/* ── What this is ── */}
      <section className="section">
        <div className="container">
          <span className="section-label">What this is</span>
          <h2>A space built around you.</h2>
          <div className="card-grid">
            {whatItIs.map(card => (
              <div className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.97rem' }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── What this is not ── */}
      <section className="section">
        <div className="container">
          <span className="section-label">What this is not</span>
          <h2>No roles you have seen before.</h2>
          <div className="card-grid">
            {whatItIsNot.map(card => (
              <div className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.97rem' }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── How circles work ── */}
      <section className="section">
        <div className="container">
          <span className="section-label">How circles work</span>
          <h2>Simple, intentional, and private.</h2>
          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', maxWidth: '60ch' }}>
            <p>Circles are hosted online.</p>
            <p>Each circle has one or more Starters.</p>
            <p>Starters open the space, read the guidelines, and help protect the tone of the circle.</p>
            <p>People may share, listen, or pass.</p>
            <p>No one is pressured to tell their story.</p>
            <p>The circle is built around privacy, respect, and consent.</p>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Sharing guide ── */}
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

      <hr className="divider" />

      {/* ── Mid-page Navi nudge ── */}
      <section className="section navi-mid">
        <div className="container">
          <div className="navi-mid-inner">
            <p>
              <strong>Have questions before you show up?</strong> Navi is a good place
              to start. Ask anything — about the circle, what to expect, or whether
              this is right for you.
            </p>
            <a
              href={NAVI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-navi"
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M18 5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2V5zm-9 3a1 1 0 112 0 1 1 0 01-2 0zm-3 0a1 1 0 112 0 1 1 0 01-2 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd"/>
              </svg>
              Talk to Navi
            </a>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* ── Invite form ── */}
      <section className="section" id="invite">
        <div className="container">
          <span className="section-label">Request an invite</span>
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
                <label htmlFor="invite-name">Name or alias</label>
                <input
                  id="invite-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Whatever you are comfortable using"
                />
              </div>
              <div className="form-group">
                <label htmlFor="invite-email">Email</label>
                <input
                  id="invite-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="invite-why">What brings you here?</label>
                <textarea
                  id="invite-why"
                  name="why"
                  value={form.why}
                  onChange={handleChange}
                  placeholder="Share as much or as little as you like."
                />
              </div>
              <div className="form-group">
                <label htmlFor="invite-interest">I am interested in…</label>
                <select
                  id="invite-interest"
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
