import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest, setPhotographerAuth } from '../api/client'
import studioProfile from '../assets/DSC02391.JPG'

const PhotographerForm = ({ onRegistered }) => {
  const navigate = useNavigate()
  const [mode, setMode] = useState('register')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [studioName, setStudioName] = useState('')
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('')
  const [specialisation, setSpecialisation] = useState('')
  const [bio, setBio] = useState('')
  const [profileFile, setProfileFile] = useState(null)

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('email', email)
      formData.append('password', password)
      formData.append('phone', phone)
      formData.append('studioName', studioName || 'Lenscraft')
      formData.append('location', location)
      formData.append('experience', experience || '0')
      formData.append('specialisation', specialisation)
      formData.append('bio', bio)
      if (profileFile) {
        formData.append('profileImage', profileFile)
      }

      const data = await apiRequest('/api/photographers', {
        method: 'POST',
        body: formData,
      })

      setPhotographerAuth({ token: data.token, user: data.user })

      if (onRegistered) {
        onRegistered(data)
      } else {
        navigate('/portfolio')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const data = await apiRequest('/api/auth/photographer/login', {
        method: 'POST',
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })

      setPhotographerAuth(data)

      if (onRegistered) {
        onRegistered(data)
      } else {
        navigate('/portfolio')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel border-neutral-700">

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-neutral-400 text-xs tracking-widest mb-1">PHOTOGRAPHER ACCESS</p>
          <h2 className="heading mb-0">
            {mode === 'register' ? 'Photographer Registration' : 'Photographer Login'}
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setMode('register')
              setError('')
            }}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-black'
                : 'border border-neutral-700 text-neutral-300 hover:text-white'
            }`}
          >
            New Registration
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('login')
              setError('')
            }}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-black'
                : 'border border-neutral-700 text-neutral-300 hover:text-white'
            }`}
          >
            Photographer Login
          </button>
        </div>
      </div>

      {error && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {error}
        </p>
      )}

      {mode === 'register' ? (
        <form onSubmit={handleRegister} className="mb-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Photographer name"
              className="field"
              required
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="field"
              required
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password (min 4 chars)"
              minLength={4}
              className="field"
              required
            />

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="field"
              required
            />

            <input
              type="text"
              value={studioName}
              onChange={(e) => setStudioName(e.target.value)}
              placeholder="Studio name"
              className="field"
            />

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="field"
              required
            />

            <input
              type="number"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="Years of experience"
              min="0"
              className="field"
            />

            <select
              value={specialisation}
              onChange={(e) => setSpecialisation(e.target.value)}
              className="field"
              required
            >
              <option value="">Photography Specialisation</option>
              <option value="Wedding Photography">Wedding Photography</option>
              <option value="Portrait Photography">Portrait Photography</option>
              <option value="Fashion Photography">Fashion Photography</option>
              <option value="Event Photography">Event Photography</option>
              <option value="Wildlife Photography">Wildlife Photography</option>
            </select>

          </div>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="About yourself"
            className="field"
          />

          <label className="block mb-2">
            Profile Photograph
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setProfileFile(e.target.files?.[0] || null)}
            className="field"
          />

          <button type="submit" disabled={submitting} className="btn">
            {submitting ? 'Registering...' : 'Register Photographer'}
          </button>

        </form>
      ) : (
        <form onSubmit={handleLogin} className="mb-8">

          <input
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="Registered photographer email"
            className="field"
            required
          />

          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Password"
            className="field"
            required
          />

          <button type="submit" disabled={submitting} className="btn">
            {submitting ? 'Logging In...' : 'Login & Create Portfolio'}
          </button>

        </form>
      )}

      <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5">
        <img
          src={studioProfile}
          alt="Sudeep Studio Profile"
          className="w-20 h-20 object-cover rounded-full border border-neutral-700"
        />
        <div>
          <h3 className="text-lg font-semibold text-white">Sudeep — Lenscraft</h3>
          <p className="text-neutral-400 text-sm">Portrait &amp; Wedding Photography • Bengaluru • 6 Years Experience</p>
          <p className="text-neutral-500 text-sm mt-1">
            Visual storytelling focused on natural light, candid emotion, and timeless composition.
          </p>
        </div>
      </div>

    </section>
  )
}

export default PhotographerForm
