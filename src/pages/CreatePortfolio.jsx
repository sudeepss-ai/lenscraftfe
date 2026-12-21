import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Portfolio from '../components/Portfolio'
import AccountSettings from '../components/AccountSettings'
import { clearPhotographerAuth, getAdminAuth, getPhotographerAuth } from '../api/client'

const CreatePortfolio = () => {
  const navigate = useNavigate()
  const [showAccount, setShowAccount] = useState(false)
  const [, setRefresh] = useState(0)
  const photographerAuth = getPhotographerAuth()
  const adminAuth = getAdminAuth()
  const activeUser = photographerAuth?.user || adminAuth?.user

  if (!photographerAuth?.token && !adminAuth?.token) {
    return <Navigate to="/register" replace />
  }

  const handleLogout = () => {
    clearPhotographerAuth()
    navigate('/register')
  }

  return (
    <div>
      <Navbar />

      <main className="section">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-neutral-400 text-xs tracking-widest mb-1">
              SIGNED IN AS {activeUser?.name?.toUpperCase() || 'PHOTOGRAPHER'}
            </p>
            <h1 className="text-4xl font-bold text-white">
              Create Portfolio
            </h1>
          </div>

          {photographerAuth?.token && (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAccount((prev) => !prev)}
                className="border border-neutral-700 text-neutral-300 hover:border-white hover:text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer"
              >
                {showAccount ? 'Hide Account Settings' : 'Account Settings'}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="border border-neutral-700 text-neutral-300 hover:border-white hover:text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer"
              >
                Photographer Logout
              </button>
            </div>
          )}
        </div>

        {showAccount && photographerAuth?.token && (
          <AccountSettings
            role="photographer"
            onUpdated={() => setRefresh((r) => r + 1)}
          />
        )}

        <Portfolio />

      </main>

      <Footer />
    </div>
  )
}

export default CreatePortfolio
