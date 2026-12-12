import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Register', href: '#register' },
  { label: 'Teams', href: '#teams' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={close}>Blockchain Club</a>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <a href="#register" className="btn btn-small nav-cta" onClick={close}>Register Now</a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
