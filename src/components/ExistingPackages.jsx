import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

const ExistingPackages = ({ refreshKey, onSelectPackage, allowDelete = false, onDeleted }) => {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiRequest('/api/packages')
      .then((data) => {
        if (active) setPackages(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [refreshKey])

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/api/packages/${id}`, { method: 'DELETE', authRole: 'admin' })
      setPackages((prev) => prev.filter((pkg) => pkg._id !== id))
      if (onDeleted) onDeleted()
    } catch {
      // Ignore error
    }
  }

  return (
    <section className="panel">

      <h2 className="heading">
        Available Photography Packages
      </h2>

      {loading ? (
        <p className="empty">Loading packages...</p>
      ) : packages.length === 0 ? (
        <p className="empty">No photography packages available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {packages.map((pkg) => (
            <div
              key={pkg._id}
              className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 hover:border-neutral-500 transition flex flex-col justify-between"
            >
              <div>
                <p className="text-xs tracking-widest text-neutral-400 uppercase">{pkg.tier || 'Custom'}</p>
                <h3 className="text-xl font-semibold text-white mt-1">{pkg.name}</h3>
                <p className="text-3xl font-bold text-white mt-3">
                  ₹{Number(pkg.price || 0).toLocaleString('en-IN')}
                </p>
                <p className="text-neutral-400 text-sm mt-2">
                  {pkg.durationHours} Hours • {pkg.editedPhotos} Edited Photos
                </p>
                <p className="text-neutral-500 text-sm mt-3">
                  {pkg.description}
                </p>
              </div>

              {onSelectPackage && (
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="mt-5 border border-neutral-700 text-neutral-200 hover:border-white hover:text-white py-2 px-4 rounded-lg text-sm transition cursor-pointer"
                >
                  Select Package
                </button>
              )}

              {allowDelete && (
                <button
                  type="button"
                  onClick={() => handleDelete(pkg._id)}
                  className="mt-5 border border-neutral-800 text-neutral-400 hover:border-neutral-500 hover:text-white py-2 px-4 rounded-lg text-xs transition cursor-pointer"
                >
                  Remove Package
                </button>
              )}
            </div>
          ))}
        </div>
      )}

    </section>
  )
}

export default ExistingPackages
