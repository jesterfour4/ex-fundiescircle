import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>Ex-Fundies Circle</strong>
            <p>A safe landing place after high-control religion.</p>
            <p className="footer-tagline">People gather. People share. People listen.</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="footer-nav" role="list">
              {[
                ['About', '/about'],
                ['Meetings', '/meetings'],
                ['Guidelines', '/guidelines'],
                ['Resources', '/resources'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Ex-Fundies Circle · Prototype
        </p>
      </div>
    </footer>
  )
}
