import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import EventInfo from './components/EventInfo.jsx'
import Schedule from './components/Schedule.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import RegisteredTeams from './components/RegisteredTeams.jsx'
import Footer from './components/Footer.jsx'

const STORAGE_KEY = 'blockchain-club-teams'

function loadTeams() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export default function App() {
  const [teams, setTeams] = useState(loadTeams)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(teams))
    } catch {
      /* storage unavailable (private mode); teams stay in memory */
    }
  }, [teams])

  const addTeam = (team) => setTeams((prev) => [...prev, { ...team, id: Date.now() }])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EventInfo />
        <Schedule />
        <RegistrationForm onRegister={addTeam} />
        <RegisteredTeams teams={teams} />
      </main>
      <Footer />
    </>
  )
}
