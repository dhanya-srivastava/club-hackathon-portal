import { CalendarDays, Clock, Users } from 'lucide-react'

export const EVENT_DATE = '14–15 March 2027'

export default function Hero() {
  const status = import.meta.env.VITE_PORTAL_STATUS || 'Status Unavailable'

  return (
    <section id="home" className="hero">
      <div className="container">
        <p className="label">Blockchain Club presents</p>
        <h1>Build beyond limits.</h1>
        <p className="subtitle">24 hours. One mission. Infinite possibilities.</p>
        <p className="lead">
          Bring your ideas to life, collaborate with passionate developers, and build solutions
          for the future of blockchain technology.
        </p>

        <ul className="hero-facts">
          <li><CalendarDays size={18} /> {EVENT_DATE}</li>
          <li><Clock size={18} /> 24 hours</li>
          <li><Users size={18} /> Teams of 2–4</li>
        </ul>

        <div className="hero-actions">
          <a href="#register" className="btn">Register Your Team</a>
          <a href="#schedule" className="btn btn-outline">Explore Schedule</a>
          <span className="badge"><span className="dot" />{status}</span>
        </div>
      </div>
    </section>
  )
}
