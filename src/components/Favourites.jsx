import { useEffect, useState } from 'react'
import { apiRequest, resolveImageUrl } from '../api/client'

const Favourites = ({ refreshKey, onPhotosChanged }) => {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiRequest('/api/photos?favouritesOrSelected=true')
      .then((data) => {
        if (active) setPhotos(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [refreshKey])

  const handleToggle = async (photoId, updates) => {
    try {
      const updated = await apiRequest(`/api/photos/${photoId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates),
      })
      setPhotos((prev) =>
        prev
          .map((p) => (p._id === photoId ? updated : p))
          .filter((p) => p.selected || p.favourite),
      )
      if (onPhotosChanged) onPhotosChanged()
    } catch {
      // Ignore transient errors
    }
  }

  return (
    <section className="panel">

      <h2 className="heading">
        Selected Photos &amp; Favourites
      </h2>

      {loading ? (
        <p className="empty">Loading selected photographs...</p>
      ) : photos.length === 0 ? (
        <p className="empty">No photographs selected or marked as favourite yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {photos.map((photo) => {
            const imageSrc = resolveImageUrl(photo.imageUrl)
            return (
              <div key={photo._id} className="bg-neutral-950 border border-neutral-800 rounded-xl p-5">
                <img
                  src={imageSrc}
                  alt={photo.title}
                  className="w-full h-56 object-cover rounded-lg"
                />
                <h3 className="text-xl mt-4 text-white">{photo.title}</h3>
                <p className="text-neutral-400 mb-3">
                  {photo.category}
                  {photo.selected ? ' • Selected' : ''}
                  {photo.favourite ? ' • Favourite' : ''}
                </p>
                <label className="flex gap-2 mb-2 text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(photo.selected)}
                    onChange={() => handleToggle(photo._id, { selected: !photo.selected })}
                  />
                  Selected
                </label>
                <label className="flex gap-2 mb-4 text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(photo.favourite)}
                    onChange={() => handleToggle(photo._id, { favourite: !photo.favourite })}
                  />
                  Favourite
                </label>
                <a href={imageSrc} download={photo.title} target="_blank" rel="noreferrer" className="btn">
                  Download
                </a>
              </div>
            )
          })}
        </div>
      )}

      <a href="#photo-gallery" className="btn">
        Browse Photos
      </a>

    </section>
  )
}

export default Favourites
