import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api/client'

const Portfolio = () => {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [files, setFiles] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    setError('')

    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('category', category)
      formData.append('description', description)
      formData.append(
        'photographerName',
        localStorage.getItem('lenscraft_photographer') || 'Lenscraft Studio',
      )
      for (const file of files) {
        formData.append('images', file)
      }

      const created = await apiRequest('/api/photos', {
        method: 'POST',
        body: formData,
        authRole: 'photographer',
      })

      setTitle('')
      setCategory('')
      setDescription('')
      setFiles([])
      e.target.reset()
      setMessage(`Uploaded ${created.length} photograph(s) to the Lenscraft gallery!`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel" id="portfolio">

      <h2 className="heading">
        Create Portfolio
      </h2>

      {message && (
        <div className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-4 mb-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>{message}</span>
          <Link to="/gallery" className="underline text-white">
            View in Gallery →
          </Link>
        </div>
      )}

      {error && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-300 rounded-lg p-3 mb-4 text-sm">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Photo title"
          className="field"
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="field"
          required
        >
          <option value="">Select Category</option>
          <option value="Portrait">Portrait</option>
          <option value="Wedding">Wedding</option>
          <option value="Landscape">Landscape</option>
          <option value="Street">Street</option>
          <option value="Wildlife">Wildlife</option>
          <option value="Fashion">Fashion</option>
        </select>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Photo description"
          className="field"
        />

        <label className="block mb-2">
          Select Photographs
        </label>

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
          className="field"
          required
        />

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Uploading...' : 'Submit Portfolio'}
        </button>

        <button
          type="reset"
          onClick={() => {
            setTitle('')
            setCategory('')
            setDescription('')
            setFiles([])
          }}
          className="ml-4 text-neutral-400 hover:text-white transition"
        >
          Clear
        </button>

      </form>

    </section>
  )
}

export default Portfolio
