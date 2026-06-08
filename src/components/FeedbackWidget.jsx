import { useState } from 'react'

export default function FeedbackWidget() {
  const [open, setOpen] = useState(false)
  const [vote, setVote] = useState(null) // 'up' | 'down'
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Prototype: no backend — just show thank-you
    setDone(true)
    setTimeout(() => {
      setDone(false)
      setOpen(false)
      setVote(null)
      setText('')
    }, 2500)
  }

  function handleClose() {
    setOpen(false)
    setVote(null)
    setText('')
    setDone(false)
  }

  return (
    <div className="feedback-widget" aria-live="polite">
      {open && (
        <div className="feedback-panel" role="dialog" aria-label="Share feedback">
          {done ? (
            <p className="feedback-thankyou">Thank you for the feedback. ◦</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <h4>How is this page feeling?</h4>

              <div className="feedback-thumbs">
                <button
                  type="button"
                  className={`thumb-btn${vote === 'up' ? ' selected-up' : ''}`}
                  aria-pressed={vote === 'up'}
                  onClick={() => setVote('up')}
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M2 10.5a1 1 0 011-1h1.5V17H3a1 1 0 01-1-1v-5.5zM6.5 9.25V17h7.75a1.5 1.5 0 001.47-1.2l1-5.5A1.5 1.5 0 0015.25 8.5H11.5V5a2 2 0 00-2-2 .5.5 0 00-.5.5v.75L6.5 9.25z"/>
                  </svg>
                  Helpful
                </button>
                <button
                  type="button"
                  className={`thumb-btn${vote === 'down' ? ' selected-down' : ''}`}
                  aria-pressed={vote === 'down'}
                  onClick={() => setVote('down')}
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M18 9.5a1 1 0 01-1 1h-1.5V3H17a1 1 0 011 1v5.5zM13.5 10.75V3H5.75A1.5 1.5 0 004.28 4.2l-1 5.5A1.5 1.5 0 004.75 11.5H8.5V15a2 2 0 002 2 .5.5 0 00.5-.5v-.75l2.5-5z"/>
                  </svg>
                  Confusing
                </button>
              </div>

              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Anything you want to share? (optional)"
                aria-label="Describe your experience"
              />

              <div className="feedback-panel-actions">
                <button type="button" className="feedback-cancel" onClick={handleClose}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="feedback-submit"
                  disabled={!vote && !text.trim()}
                >
                  Send
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <button
        className="feedback-trigger"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-label="Share feedback about this page"
      >
        <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M18 5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2V5zm-9 3a1 1 0 112 0 1 1 0 01-2 0zm-3 0a1 1 0 112 0 1 1 0 01-2 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd"/>
        </svg>
        Feedback
      </button>
    </div>
  )
}
