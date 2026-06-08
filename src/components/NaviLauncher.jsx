const NAVI_URL = 'https://chatgpt.com/g/g-6a2665e7f84c81919fd84c3b21a7ada9-ex-fundies-navigator'

export default function NaviLauncher() {
  return (
    <div className="navi-launcher" aria-label="Open Navi, your guide">
      <a
        href={NAVI_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="navi-trigger"
        aria-label="Chat with Navi — your Ex-Fundies Circle guide"
      >
        <span className="navi-avatar" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </span>
        <span className="navi-label">
          <span className="navi-name">Navi</span>
          <span className="navi-sub">Your guide</span>
        </span>
      </a>
    </div>
  )
}
