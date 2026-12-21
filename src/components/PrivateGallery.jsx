import { useEffect, useState } from 'react'
import { apiRequest, resolveImageUrl } from '../api/client'

const PrivateGallery = ({ refreshKey }) => {
  const [galleries, setGalleries] = useState([])
  const [codes, setCodes] = useState({})
  const [unlocked, setUnlocked] = useState({})
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    apiRequest('/api/private-galleries')
      .then((data) => {
        if (active) setGalleries(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [refreshKey])

  const handleUnlock = async (e, galleryId) => {
    e.preventDefault()
    setErrors((prev) => ({ ...prev, [galleryId]: '' }))
    try {
      const data = await apiRequest(`/api/private-galleries/${galleryId}/unlock`, {
        method: 'POST',
        body: JSON.stringify({ accessCode: codes[galleryId] || '' }),
      })
      setUnlocked((prev) => ({ ...prev, [galleryId]: data.images }))
    } catch (err) {
      setErrors((prev) => ({ ...prev, [galleryId]: err.message }))
    }
  }

  return (
    <section className="panel">

      <div className="mb-6">
        <h2 className="heading mb-1">
          Private Client Galleries
        </h2>
        <p className="text-neutral-400 text-sm">
          Client-only galleries prepared by the studio. Enter your access code to unlock, view, and download (sample codes: <span className="text-neutral-200 font-mono">WEDDING2026</span>, <span className="text-neutral-200 font-mono">ANANYA101</span>).
        </p>
      </div>

      {loading ? (
        <p className="empty">Loading private client galleries...</p>
      ) : galleries.length === 0 ? (
        <p className="empty">No private client galleries available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {galleries.map((gallery) => {
            const images = unlocked[gallery._id]
            return (
              <div
                key={gallery._id}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 hover:border-neutral-600 transition"
              >
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={resolveImageUrl(gallery.coverImage)}
                    alt={gallery.galleryName}
                    className="w-full h-56 object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="text-xl mt-4 text-white">{gallery.galleryName}</h3>
                <p className="text-neutral-400 mt-1">Client: {gallery.clientName} • Private View</p>
                <p className="text-neutral-500 text-sm mb-4">{gallery.photoCount} High-Res Photographs</p>

                {!images ? (
                  <form onSubmit={(e) => handleUnlock(e, gallery._id)}>
                    <input
                      type="password"
                      value={codes[gallery._id] || ''}
                      onChange={(e) => setCodes((prev) => ({ ...prev, [gallery._id]: e.target.value }))}
                      placeholder="Enter gallery access code"
                      className="field"
                      required
                    />
                    {errors[gallery._id] && (
                      <p className="text-neutral-300 text-xs mb-3">{errors[gallery._id]}</p>
                    )}
                    <button type="submit" className="btn w-full text-center">
                      Unlock &amp; View Gallery
                    </button>
                  </form>
                ) : (
                  <div className="space-y-3 border-t border-neutral-800 pt-4">
                    <p className="text-xs uppercase tracking-widest text-neutral-300">
                      Gallery Unlocked ({images.length} photos)
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {images.map((img, idx) => {
                        const url = resolveImageUrl(img)
                        return (
                          <div key={img + idx} className="space-y-2">
                            <img
                              src={url}
                              alt={`${gallery.galleryName} ${idx + 1}`}
                              className="w-full h-28 object-cover rounded-lg border border-neutral-800"
                            />
                            <a
                              href={url}
                              download={`${gallery.galleryName}-${idx + 1}`}
                              target="_blank"
                              rel="noreferrer"
                              className="block text-center border border-neutral-700 text-neutral-200 hover:border-white hover:text-white text-xs py-1.5 rounded-lg transition"
                            >
                              Download #{idx + 1}
                            </a>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

    </section>
  )
}

export default PrivateGallery
