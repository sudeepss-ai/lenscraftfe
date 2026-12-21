import { useState } from 'react'
import { apiRequest, getAdminAuth, getPhotographerAuth, setAdminAuth, setPhotographerAuth } from '../api/client'

const AccountSettings = ({ role, onUpdated }) => {
  const initialAuth = role === 'admin' ? getAdminAuth() : getPhotographerAuth()
  const [name, setName] = useState(initialAuth?.user?.name || '')
  const [email, setEmail] = useState(initialAuth?.user?.email || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    setError('')

    try {
      const data = await apiRequest('/api/auth/account', {
        method: 'PATCH',
        authRole: role,
        body: JSON.stringify({
          name,
          email,
          currentPassword,
          newPassword: newPassword || undefined,
        }),
      })

      if (role === 'admin') {
        setAdminAuth(data)
      } else {
        setPhotographerAuth(data)
      }

      setCurrentPassword('')
      setNewPassword('')
      setMessage('Account credentials updated in MongoDB.')
      if (onUpdated) onUpdated(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">
      <p className="text-neutral-400 text-xs tracking-widest mb-1">SECURITY &amp; PROFILE</p>
      <h2 className="heading">
        Change Username &amp; Password
      </h2>

      {message && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {message}
        </p>
      )}

      {error && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-300 rounded-lg p-3 mb-4 text-sm">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Display Name / Username</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="field"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">Login Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="field"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="field"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">New Password (optional)</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Leave blank to keep current"
              minLength={4}
              className="field"
            />
          </div>
        </div>

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Updating...' : 'Save Credentials'}
        </button>
      </form>
    </section>
  )
}

export default AccountSettings
