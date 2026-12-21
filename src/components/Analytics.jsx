import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

const Analytics = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalClients: 0,
    totalRevenue: 0,
    totalPhotographs: 0,
    upcomingShoots: 0,
    pendingPayments: 0,
    clientGalleries: 0,
    approvedPhotos: 0,
  })

  useEffect(() => {
    let active = true
    apiRequest('/api/analytics', { authRole: 'admin' })
      .then((data) => {
        if (active) setStats(data)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  return (
    <section>

      <h2 className="heading">
        Business Analytics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <div className="panel">
          <p className="text-neutral-400">Total Bookings</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.totalBookings}</h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Total Clients</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.totalClients}</h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Total Revenue</p>
          <h3 className="text-4xl font-bold mt-3 text-white">
            ₹{Number(stats.totalRevenue || 0).toLocaleString('en-IN')}
          </h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Total Photographs</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.totalPhotographs}</h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Upcoming Shoots</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.upcomingShoots}</h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Pending Payments</p>
          <h3 className="text-4xl font-bold mt-3 text-white">
            ₹{Number(stats.pendingPayments || 0).toLocaleString('en-IN')}
          </h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Client Galleries</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.clientGalleries}</h3>
        </div>

        <div className="panel">
          <p className="text-neutral-400">Approved Photos</p>
          <h3 className="text-4xl font-bold mt-3 text-white">{stats.approvedPhotos}</h3>
        </div>

      </div>

    </section>
  )
}

export default Analytics
