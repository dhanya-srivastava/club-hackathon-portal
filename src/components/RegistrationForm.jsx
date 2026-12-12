
import { CheckCircle2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export const TRACKS = [
  'Decentralized Finance (DeFi)',
  'Blockchain Infrastructure',
  'Web3 & Identity',
  'Smart Contracts',
  'Supply Chain & Transparency',
  'Open Innovation',
]

const EMPTY = {
  teamName: '',
  leaderName: '',
  email: '',
  teamSize: '',
  track: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}

  if (!v.teamName.trim()) e.teamName = 'Enter a team name.'
  if (!v.leaderName.trim()) e.leaderName = 'Enter the team leader’s name.'

  if (!v.email.trim()) {
    e.email = 'Enter an email address.'
  } else if (!EMAIL_RE.test(v.email.trim())) {
    e.email = 'Enter a valid email, like name@university.edu.'
  }

  const size = Number(v.teamSize)

  if (v.teamSize === '') {
    e.teamSize = 'Enter your team size.'
  } else if (!Number.isInteger(size) || size < 2 || size > 4) {
    e.teamSize = 'Team size must be a whole number from 2 to 4.'
  }

  if (!v.track) e.track = 'Choose a problem track.'

  return e
}

function Field({ label, id, error, children }) {
  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

export default function RegistrationForm({ onRegister }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const firstErrorRef = useRef(null)

  useEffect(() => {
    if (firstErrorRef.current) {
      document.getElementById(firstErrorRef.current)?.focus()
      firstErrorRef.current = null
    }
  }, [errors])

  const change = (e) => {
    const { name, value } = e.target

    setValues((v) => ({ ...v, [name]: value }))

    if (errors[name]) {
      setErrors((er) => ({ ...er, [name]: undefined }))
    }

    if (success) setSuccess('')
  }

  const submit = (e) => {
    e.preventDefault()

    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      firstErrorRef.current = Object.keys(found)[0]
      return
    }

    onRegister({
      teamName: values.teamName.trim(),
      leaderName: values.leaderName.trim(),
      email: values.email.trim(),
      teamSize: Number(values.teamSize),
      track: values.track,
    })

    setSuccess(
      `${values.teamName.trim()} is registered. See your team in the directory below.`
    )

    setValues(EMPTY)
  }

  const props = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: change,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section id="register" className="section">
      <div className="container narrow">
        <h2>Register your team</h2>

        <p className="section-intro">
          All fields are required. One registration per team.
        </p>

        {success && (
          <div className="success" role="status">
            <CheckCircle2 size={20} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={submit} noValidate>
          <Field label="Team name" id="teamName" error={errors.teamName}>
            <input
              type="text"
              autoComplete="off"
              maxLength={40}
              {...props('teamName')}
            />

            <p className="character-count" aria-live="polite">
              {values.teamName.length}/40 characters
            </p>
          </Field>

          <Field label="Team leader name" id="leaderName" error={errors.leaderName}>
            <input type="text" autoComplete="name" {...props('leaderName')} />
          </Field>

          <Field label="Team leader email" id="email" error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              placeholder="name@university.edu"
              {...props('email')}
            />
          </Field>

          <Field label="Team size (2–4 members)" id="teamSize" error={errors.teamSize}>
            <input type="number" inputMode="numeric" {...props('teamSize')} />
          </Field>

          <Field label="Problem track" id="track" error={errors.track}>
            <select {...props('track')}>
              <option value="">Select a track</option>
              {TRACKS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>

          <button type="submit" className="btn">
            Register team
          </button>
        </form>
      </div>
    </section>
  )
}
