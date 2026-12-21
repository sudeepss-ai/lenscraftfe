import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

const AppointmentList = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    apiRequest('/api/bookings', { authRole: 'admin' })
      .then((data) => {
        if (active) setBookings(data)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleStatusChange = async (id, status) => {
    try {
      const updated = await apiRequest(`/api/bookings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        authRole: 'admin',
      })
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)))
    } catch {
      // Ignore transient error
    }
  }

  return (
    <section className="panel">

      <h2 className="heading">
        Appointment Management
      </h2>

      {loading ? (
        <p className="empty">Loading appointments...</p>
      ) : bookings.length === 0 ? (
        <p className="empty">No appointments available.</p>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-neutral-800">
              <tr>
                <th className="p-3">Client</th>
                <th className="p-3">Type</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
                <th className="p-3">Location</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-b border-neutral-800">
                  <td className="p-3 text-white">{booking.clientName}</td>
                  <td className="p-3 text-neutral-300">{booking.photographyType}</td>
                  <td className="p-3 text-neutral-300">{booking.bookingDate}</td>
                  <td className="p-3 text-neutral-300">{booking.bookingTime}</td>
                  <td className="p-3 text-neutral-400 text-sm">{booking.location}</td>
                  <td className="p-3">
                    <select
                      value={booking.status}
                      onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                      className="bg-neutral-950 border border-neutral-700 rounded-lg px-2.5 py-1.5 text-sm text-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </section>
  )
}

export default AppointmentList
