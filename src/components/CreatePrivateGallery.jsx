import { useState } from 'react'
import { apiRequest } from '../api/client'

const CreatePrivateGallery = ({ onCreated }) => {
  const [clientName, setClientName] = useState('')
  const [galleryName, setGalleryName] = useState('')
  const [accessCode, setAccessCode] = useState('')
  const [files, setFiles] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    try {
      const formData = new FormData()
      formData.append('clientName', clientName)
      formData.append('galleryName', galleryName)
      formData.append('accessCode', accessCode)
      for (const file of files) {
        formData.append('images', file)
      }

      const created = await apiRequest('/api/private-galleries', {
        method: 'POST',
        body: formData,
        authRole: 'admin',
      })

      setClientName('')
      setGalleryName('')
      setAccessCode('')
      setFiles([])
      e.target.reset()
      setMessage(`Private gallery "${created.galleryName}" created for ${created.clientName}.`)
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
        Create Private Client Gallery
      </h2>

      {message && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Client name"
          className="field"
          required
        />

        <input
          type="text"
          value={galleryName}
          onChange={(e) => setGalleryName(e.target.value)}
          placeholder="Gallery name"
          className="field"
          required
        />

        <input
          type="password"
          value={accessCode}
          onChange={(e) => setAccessCode(e.target.value)}
          placeholder="Gallery access code"
          className="field"
          required
        />

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
          className="field"
          required
        />

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Creating...' : 'Create Gallery'}
        </button>

      </form>

    </section>
  )
}

export default CreatePrivateGallery
