import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useInvite } from '../context/InviteContext'

const NAVI_URL = 'https://chatgpt.com/g/g-6a2665e7f84c81919fd84c3b21a7ada9-ex-fundies-navigator'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { openInvite } = useInvite()

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          Ex-Fundies Circle
        </Link>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </button>

        <ul className={`nav-links${open ? ' open' : ''}`} role="list">
          {[
            ['About', '/about'],
            ['Meetings', '/meetings'],
            ['Guidelines', '/guidelines'],
            ['Resources', '/resources'],
            ['Contact', '/contact'],
          ].map(([label, to]) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) => isActive ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}

          {/* Navi — external link, styled as its own nav item */}
          <li className="nav-navi">
            <a
              href={NAVI_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path fillRule="evenodd" d="M18 5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2V5zm-9 3a1 1 0 112 0 1 1 0 01-2 0zm-3 0a1 1 0 112 0 1 1 0 01-2 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd"/>
              </svg>
              Talk to Navi
            </a>
          </li>

          <li className="nav-cta">
            <button
              className="nav-cta-btn"
              onClick={() => { setOpen(false); openInvite() }}
              type="button"
            >
              Request an Invite
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
