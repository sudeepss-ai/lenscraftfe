import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { apiRequest, getAdminAuth, setAdminAuth } from '../api/client'

const AdminLogin = () => {
  const navigate = useNavigate()
  const existingAuth = getAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (existingAuth?.token && existingAuth.user?.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const data = await apiRequest('/api/auth/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      setAdminAuth(data)
      navigate('/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col justify-center items-center px-5">
      <div className="w-full max-w-md panel border-neutral-700 mb-0">
        <p className="text-neutral-400 text-xs tracking-widest mb-1">ADMINISTRATION ACCESS</p>
        <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
        <p className="text-neutral-400 text-sm mb-6">
          Sign in with your administrator email and password to manage the Lenscraft studio dashboard.
        </p>

        {error && (
          <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label className="block text-sm text-neutral-400 mb-1">Admin Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter admin email"
            className="field"
            required
          />

          <label className="block text-sm text-neutral-400 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="field"
            required
          />

          <button type="submit" disabled={submitting} className="btn w-full text-center">
            {submitting ? 'Signing In...' : 'Login to Admin Dashboard'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-end text-xs text-neutral-500">
          <Link to="/" className="text-neutral-300 hover:text-white underline transition">
            Back to Site
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
