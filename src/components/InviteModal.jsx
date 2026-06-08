import { useState, useEffect, useRef } from 'react'
import { useInvite } from '../context/InviteContext'

const INITIAL = { name: '', email: '', why: '', interest: '', anonymous: false }

export default function InviteModal() {
  const { open, closeInvite } = useInvite()
  const [form, setForm] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const firstFieldRef = useRef(null)
  const modalRef = useRef(null)

  // Focus first field when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => firstFieldRef.current?.focus(), 50)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') handleClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  function handleClose() {
    closeInvite()
    setTimeout(() => {
      setSubmitted(false)
      setForm(INITIAL)
    }, 300)
  }

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="invite-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Request an invite"
        ref={modalRef}
      >
        <div className="invite-modal-header">
          <div>
            <h2 className="invite-modal-title">Request an Invite</h2>
            <p className="invite-modal-sub">You are welcome to remain anonymous.</p>
          </div>
          <button
            className="modal-close"
            onClick={handleClose}
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <line x1="3" y1="3" x2="15" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="15" y1="3" x2="3" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="invite-modal-body">
          {submitted ? (
            <div className="form-success" role="alert">
              <strong>Thank you.</strong> This prototype form is not connected yet,
              but your interest has been noted for the site preview.
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>

              {/* Anonymous toggle */}
              <label className="anon-toggle">
                <input
                  type="checkbox"
                  name="anonymous"
                  checked={form.anonymous}
                  onChange={handleChange}
                />
                <span className="anon-toggle-track" aria-hidden="true" />
                <span className="anon-toggle-label">
                  {form.anonymous ? 'Staying anonymous' : 'Stay anonymous'}
                </span>
              </label>

              {!form.anonymous && (
                <>
                  <div className="form-group">
                    <label htmlFor="im-name">Name or alias <span className="field-optional">(optional)</span></label>
                    <input
                      id="im-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Whatever you are comfortable using"
                      ref={firstFieldRef}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="im-email">Email <span className="field-optional">(optional — only if you want a reply)</span></label>
                    <input
                      id="im-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                    />
                  </div>
                </>
              )}

              {form.anonymous && (
                // If anonymous, shift focus to the first visible field
                <div ref={firstFieldRef} tabIndex={-1} style={{ outline: 'none' }} />
              )}

              <div className="form-group">
                <label htmlFor="im-why">What brings you here? <span className="field-optional">(optional)</span></label>
                <textarea
                  id="im-why"
                  name="why"
                  value={form.why}
                  onChange={handleChange}
                  placeholder="Share as much or as little as you like. You can leave this blank."
                />
              </div>

              <div className="form-group">
                <label htmlFor="im-interest">I am interested in…</label>
                <select
                  id="im-interest"
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                >
                  <option value="">Select one (optional)</option>
                  <option value="attending">Attending a circle</option>
                  <option value="starting">Starting a circle</option>
                  <option value="both">Both</option>
                </select>
              </div>

              <div className="invite-modal-actions">
                <button type="button" className="btn btn-outline" onClick={handleClose}>
                  Not yet
                </button>
                <button type="submit" className="btn btn-primary">
                  Send
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  )
}
