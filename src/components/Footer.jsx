import { LINKS } from './Navbar.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="brand">Blockchain Club</p>
          <p className="footer-text">A student community building and learning blockchain technology together.</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Blockchain Club. All rights reserved.</div>
    </footer>
  )
}
