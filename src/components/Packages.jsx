import { useState } from 'react'
import { apiRequest } from '../api/client'

const Packages = ({ onCreated }) => {
  const [tier, setTier] = useState('Custom')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [durationHours, setDurationHours] = useState('')
  const [editedPhotos, setEditedPhotos] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    try {
      const created = await apiRequest('/api/packages', {
        method: 'POST',
        body: JSON.stringify({
          tier,
          name,
          price: Number(price),
          durationHours: Number(durationHours),
          editedPhotos: Number(editedPhotos),
          description,
        }),
        authRole: 'admin',
      })
      setTier('Custom')
      setName('')
      setPrice('')
      setDurationHours('')
      setEditedPhotos('')
      setDescription('')
      setMessage(`Package "${created.name}" created and published to Booking page.`)
      if (onCreated) onCreated(created)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">

      <h2 className="heading">
        Create New Package
      </h2>

      {message && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <select
          value={tier}
          onChange={(e) => setTier(e.target.value)}
          className="field"
        >
          <option value="Essential">Essential Tier</option>
          <option value="Popular">Popular Tier</option>
          <option value="Complete">Complete Tier</option>
          <option value="Custom">Custom Tier</option>
        </select>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Package name"
          className="field"
          required
        />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Package price (₹)"
          min="0"
          className="field"
          required
        />

        <input
          type="number"
          value={durationHours}
          onChange={(e) => setDurationHours(e.target.value)}
          placeholder="Duration in hours"
          min="1"
          className="field"
          required
        />

        <input
          type="number"
          value={editedPhotos}
          onChange={(e) => setEditedPhotos(e.target.value)}
          placeholder="Number of edited photographs"
          min="1"
          className="field"
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Package description"
          className="field"
        />

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Creating...' : 'Create Package'}
        </button>

      </form>

    </section>
  )
}

export default Packages
