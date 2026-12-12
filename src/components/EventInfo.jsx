import { Timer, Users, Boxes, Handshake } from 'lucide-react'

const ITEMS = [
  { icon: Timer, text: '24-hour hackathon' },
  { icon: Users, text: 'Team size: 2–4 members' },
  { icon: Boxes, text: 'Blockchain-focused innovation' },
  { icon: Handshake, text: 'Team-based participation' },
]

export default function EventInfo() {
  return (
    <section className="info">
      <div className="container info-grid">
        {ITEMS.map(({ icon: Icon, text }) => (
          <div key={text} className="info-item">
            <Icon size={20} />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
