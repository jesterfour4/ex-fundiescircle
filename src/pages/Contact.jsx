import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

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
          <span className="section-label">Contact</span>
          <h1>Get in touch.</h1>
          <p>
            For now, Ex-Fundies Circle is in early prototype form. This page is a
            placeholder for future contact and invitation requests.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {submitted ? (
            <div className="form-success" role="alert">
              <strong>Thank you.</strong> This prototype form is not connected yet,
              but your interest has been noted for the site preview.
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ maxWidth: '520px' }} noValidate>
              <div className="form-group">
                <label htmlFor="c-name">Name or alias</label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Whatever you are comfortable using"
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What would you like us to know?"
                  style={{ minHeight: '140px' }}
                />
              </div>
              <button type="submit" className="btn btn-primary">Send message</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
