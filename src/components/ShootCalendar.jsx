import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

const ShootCalendar = () => {
  const [photographers, setPhotographers] = useState([])
  const [schedules, setSchedules] = useState([])
  const [title, setTitle] = useState('')
  const [clientName, setClientName] = useState('')
  const [photographerId, setPhotographerId] = useState('')
  const [location, setLocation] = useState('')
  const [shootDate, setShootDate] = useState('')
  const [shootTime, setShootTime] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([
      apiRequest('/api/photographers?available=true', { authRole: 'admin' }),
      apiRequest('/api/schedules', { authRole: 'admin' }),
    ])
      .then(([pData, sData]) => {
        if (active) {
          setPhotographers(pData)
          setSchedules(sData)
        }
      })
      .catch(() => { })
    return () => {
      active = false
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    try {
      const selectedPhotographer = photographers.find((p) => p._id === photographerId)
      const created = await apiRequest('/api/schedules', {
        method: 'POST',
        body: JSON.stringify({
          title,
          clientName,
          photographerId,
          photographerName: selectedPhotographer?.name || '',
          location,
          shootDate,
          shootTime,
        }),
        authRole: 'admin',
      })
      setSchedules((prev) => [...prev, created])
      setTitle('')
      setClientName('')
      setPhotographerId('')
      setLocation('')
      setShootDate('')
      setShootTime('')
      setMessage(`Allocated "${created.title}" to ${created.photographerName}.`)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await apiRequest(`/api/schedules/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        authRole: 'admin',
      })
      setSchedules((prev) => prev.map((s) => (s._id === id ? updated : s)))
    } catch {
      // Ignore transient error
    }
  }

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/api/schedules/${id}`, { method: 'DELETE', authRole: 'admin' })
      setSchedules((prev) => prev.filter((s) => s._id !== id))
    } catch {
      // Ignore transient error
    }
  }

  return (
    <section className="panel">

      <p className="text-neutral-400 text-xs tracking-widest mb-1">ADMIN SCHEDULING</p>
      <h2 className="heading">
        Shoot Calendar &amp; Photographer Allocation
      </h2>

      {message && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Shoot title"
            className="field"
            required
          />

          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Client name"
            className="field"
            required
          />

          <select
            value={photographerId}
            onChange={(e) => setPhotographerId(e.target.value)}
            className="field"
            required
          >
            <option value="">Allocate Available Photographer</option>
            {photographers.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name} — {p.specialisation} (Available)
              </option>
            ))}
          </select>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Shoot location"
            className="field"
            required
          />

          <div>
            <label className="block text-sm text-neutral-400 mb-1">Select Shoot Date</label>
            <input
              type="date"
              value={shootDate}
              onChange={(e) => setShootDate(e.target.value)}
              className="field"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">Select Shoot Time</label>
            <input
              type="time"
              value={shootTime}
              onChange={(e) => setShootTime(e.target.value)}
              className="field"
              required
            />
          </div>

        </div>

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Allocating...' : 'Allocate & Schedule Shoot'}
        </button>

      </form>

      {schedules.length === 0 ? (
        <p className="empty">No shoots scheduled.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {schedules.map((shoot) => (
            <div key={shoot._id} className="bg-neutral-950 border border-neutral-800 rounded-xl p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-neutral-400 text-sm">
                  {shoot.shootDate} • {shoot.shootTime}
                </p>
                <span className="border border-neutral-700 text-neutral-300 text-xs px-2.5 py-0.5 rounded-full">
                  {shoot.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mt-2">{shoot.title}</h3>
              <p className="text-neutral-400 text-xs mt-1">Client: {shoot.clientName}</p>
              <p className="text-neutral-500 text-sm mt-1">{shoot.location}</p>
              <p className="text-neutral-300 text-xs mt-3 border-t border-neutral-800 pt-3">
                Allocated Photographer: <span className="text-white font-medium">{shoot.photographerName}</span>
              </p>

              <div className="flex items-center justify-between gap-2 mt-4">
                <select
                  value={shoot.status}
                  onChange={(e) => handleStatusChange(shoot._id, e.target.value)}
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-2 py-1 text-xs text-white"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <button
                  type="button"
                  onClick={() => handleDelete(shoot._id)}
                  className="text-xs text-neutral-400 hover:text-white transition cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  )
}

export default ShootCalendar