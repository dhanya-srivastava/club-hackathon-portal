import { useState } from 'react'

const EVENTS = [
  { id: 1, day: 1, time: '09:00 AM', title: 'Registration & Check-in', desc: 'Collect your badge, find your table and meet the organisers.' },
  { id: 2, day: 1, time: '10:00 AM', title: 'Opening Ceremony', desc: 'Welcome talk, rules, problem tracks and judging criteria.' },
  { id: 3, day: 1, time: '11:00 AM', title: 'Hacking Begins', desc: 'The 24-hour clock starts. Time to build.' },
  { id: 4, day: 1, time: '08:00 PM', title: 'Mid-Evaluation', desc: 'Mentors check in with every team on progress and direction.', judging: true },
  { id: 5, day: 2, time: '11:00 AM', title: 'Final Submission', desc: 'Code freeze. Submit your repository and demo link.' },
  { id: 6, day: 2, time: '12:30 PM', title: 'Final Pitch & Judging', desc: 'Each team presents to the judges in a short demo.', judging: true },
  { id: 7, day: 2, time: '03:30 PM', title: 'Winners Announcement', desc: 'Results, prizes and closing remarks.', judging: true },
]

const FILTERS = ['All', 'Day 1', 'Day 2', 'Judging']

function matches(event, filter) {
  if (filter === 'Day 1') return event.day === 1
  if (filter === 'Day 2') return event.day === 2
  if (filter === 'Judging') return !!event.judging
  return true
}

export default function Schedule() {
  const [filter, setFilter] = useState('All')
  const visible = EVENTS.filter((e) => matches(e, filter))
  const sessionCount = visible.length

  return (
    <section id="schedule" className="section section-alt">
      <div className="container">
        <h2>The schedule</h2>

        <div className="filters" role="group" aria-label="Filter schedule">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={f === filter ? 'chip active' : 'chip'}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="schedule-count" aria-live="polite">
          Showing {sessionCount} {sessionCount === 1 ? 'session' : 'sessions'}
        </p>

        <ol className="timeline">
          {visible.map((e) => (
            <li key={e.id} className="timeline-item">
              <div className="timeline-time">
                <strong>{e.time}</strong>
                <span>Day {e.day}</span>
              </div>
              <div className="timeline-body">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
