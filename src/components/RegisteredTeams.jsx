import { User, Users, Layers } from 'lucide-react'

export default function RegisteredTeams({ teams }) {
  return (
    <section id="teams" className="section section-alt">
      <div className="container">
        <h2>Registered teams</h2>
        <p className="count">Total teams registered: <strong>{teams.length}</strong></p>

        {teams.length === 0 ? (
          <p className="empty">No teams have registered yet. Yours could be the first.</p>
        ) : (
          <ul className="team-grid">
            {teams.map((t) => (
              <li key={t.id} className="team-card">
                <h3>{t.teamName}</h3>
                <p><User size={16} /> {t.leaderName}</p>
                <p><Users size={16} /> {t.teamSize} members</p>
                <p><Layers size={16} /> {t.track}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
