import { useEffect, useState } from 'react'
import AdminNavbar from './AdminNavbar'
import { apiRequest } from '../api/client'

const AdminFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiRequest('/api/feedbacks', { authRole: 'admin' })
      .then((data) => {
        if (active) setFeedbacks(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleStatusUpdate = async (id, approvalStatus) => {
    try {
      const updated = await apiRequest(`/api/feedbacks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ approvalStatus }),
        authRole: 'admin',
      })
      setFeedbacks((prev) => prev.map((f) => (f._id === id ? updated : f)))
    } catch {
      // Ignore transient error
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col">
      <AdminNavbar />

      <main className="section flex-1 w-full">

        <div className="mb-8 border-b border-neutral-800 pb-6">
          <p className="text-neutral-400 text-sm tracking-widest mb-2">
            ADMIN CLIENT REVIEW
          </p>
          <h1 className="text-4xl font-bold text-white">
            Client Feedback &amp; Approvals
          </h1>
        </div>

        <section className="panel">

          <h2 className="heading">
            Submitted Client Feedbacks
          </h2>

          {loading ? (
            <p className="empty">Loading client feedbacks...</p>
          ) : feedbacks.length === 0 ? (
            <p className="empty">No client feedbacks submitted yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {feedbacks.map((fb) => (
                <div key={fb._id} className="bg-neutral-950 border border-neutral-800 rounded-xl p-5">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{fb.clientName}</h3>
                    <select
                      value={fb.approvalStatus}
                      onChange={(e) => handleStatusUpdate(fb._id, e.target.value)}
                      className="bg-neutral-900 border border-neutral-700 text-white text-xs px-3 py-1 rounded-full"
                    >
                      <option value="Approved">Approved</option>
                      <option value="Changes Required">Changes Required</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                  <p className="text-neutral-500 text-xs mb-3">
                    {fb.targetName}
                    {fb.createdAt ? ` • ${new Date(fb.createdAt).toLocaleDateString()}` : ''}
                  </p>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    {fb.comment}
                  </p>
                </div>
              ))}
            </div>
          )}

        </section>

      </main>

      <footer className="bg-black border-t border-neutral-800 text-center py-6 px-6 text-xs text-neutral-500">
        © 2026 Lenscraft Admin. Internal Studio Management.
      </footer>
    </div>
  )
}

export default AdminFeedback
