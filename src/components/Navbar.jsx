import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/gallery?q=${encodeURIComponent(trimmed)}` : '/gallery')
  }

  return (
    <nav className="bg-black border-b border-neutral-800 px-6 py-5">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-5">

        <Link to="/" className="text-2xl font-bold text-white">
          Lenscraft
        </Link>

        <form
          onSubmit={handleSearch}
          className="flex items-center bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 w-full sm:w-64 focus-within:border-neutral-500 transition"
        >
          <FaSearch className="text-neutral-400 text-xs mr-2 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search photos, categories..."
            className="bg-transparent text-sm text-white placeholder-neutral-500 outline-none w-full"
          />
        </form>

        <div className="flex flex-wrap items-center gap-5 text-sm text-neutral-300">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/gallery" className="hover:text-white transition">Gallery</Link>
          <Link to="/booking" className="hover:text-white transition">Booking</Link>
          <Link to="/register" className="hover:text-white transition">Register</Link>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link
            to="/admin/login"
            className="border border-neutral-700 text-neutral-200 hover:border-white hover:text-white px-3 py-1 rounded-md text-xs transition"
          >
            Admin Login
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
