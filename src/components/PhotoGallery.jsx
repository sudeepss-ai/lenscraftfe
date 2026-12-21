import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'
import PhotoCard from './PhotoCard'
import { apiRequest } from '../api/client'

const PhotoGallery = ({ onOpenRegister, onPhotosChanged, refreshKey }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '')
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '')
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const activeQuery = searchParams.get('q') || ''
  const activeCategory = searchParams.get('category') || ''

  useEffect(() => {
    let active = true
    const params = new URLSearchParams()
    if (activeQuery) params.set('q', activeQuery)
    if (activeCategory) params.set('category', activeCategory)
    const qs = params.toString()

    apiRequest(`/api/photos${qs ? `?${qs}` : ''}`)
      .then((data) => {
        if (active) {
          setPhotos(data)
          setError('')
        }
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [activeQuery, activeCategory, refreshKey])

  const handleSearch = (e) => {
    e.preventDefault()
    const next = new URLSearchParams()
    if (searchInput.trim()) next.set('q', searchInput.trim())
    if (categoryFilter) next.set('category', categoryFilter)
    setSearchParams(next)
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setCategoryFilter('')
    setSearchParams({})
  }

  const handleToggle = async (photoId, updates) => {
    try {
      const updated = await apiRequest(`/api/photos/${photoId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      })
      setPhotos((prev) => prev.map((p) => (p._id === photoId ? updated : p)))
      if (onPhotosChanged) onPhotosChanged()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="panel" id="photo-gallery">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-neutral-400 text-xs tracking-widest mb-1">CURATED COLLECTION</p>
          <h2 className="heading mb-1">
            Photo Gallery
          </h2>
          <p className="text-neutral-400 text-sm">
            Explore full-colour photography across portrait, street, wedding, landscape, wildlife, and editorial fashion.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenRegister}
          className="btn shrink-0"
        >
          Add Photographs
        </button>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex items-center bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 flex-1 focus-within:border-white transition">
          <FaSearch className="text-neutral-400 mr-3 shrink-0" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search photographs by title, photographer, or category..."
            className="bg-transparent text-white placeholder-neutral-500 outline-none w-full text-sm"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 text-white text-sm md:w-52"
        >
          <option value="">All Categories</option>
          <option value="Portrait">Portrait</option>
          <option value="Street">Street</option>
          <option value="Wedding">Wedding</option>
          <option value="Landscape">Landscape</option>
          <option value="Wildlife">Wildlife</option>
          <option value="Fashion">Fashion</option>
        </select>

        <button type="submit" className="btn shrink-0">
          Search
        </button>

        {(activeQuery || activeCategory) && (
          <button
            type="button"
            onClick={handleClearSearch}
            className="border border-neutral-700 text-neutral-300 hover:text-white hover:border-white px-4 py-3 rounded-lg text-sm transition shrink-0"
          >
            Reset
          </button>
        )}
      </form>

      {error && (
        <p className="text-neutral-300 border border-neutral-700 bg-neutral-950 rounded-lg p-3 mb-4 text-sm">
          {error}
        </p>
      )}

      {loading ? (
        <p className="empty">Loading photographs...</p>
      ) : photos.length === 0 ? (
        <p className="empty">No matching photographs found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <PhotoCard key={photo._id} photo={photo} onToggle={handleToggle} />
          ))}
        </div>
      )}

    </section>
  )
}

export default PhotoGallery
