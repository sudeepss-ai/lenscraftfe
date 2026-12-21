import { useState } from 'react'
import { apiRequest } from '../api/client'

const getInitialType = (pkg) => {
  const lower = (pkg?.name || '').toLowerCase()
  if (lower.includes('wedding')) return 'Wedding'
  if (lower.includes('portrait')) return 'Portrait'
  if (lower.includes('fashion') || lower.includes('editorial')) return 'Fashion'
  return ''
}

const BookingForm = ({ selectedPackage }) => {
  const [clientName, setClientName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [photographyType, setPhotographyType] = useState(() => getInitialType(selectedPackage))
  const [packageName, setPackageName] = useState(() => selectedPackage?.name || '')
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [location, setLocation] = useState('')
  const [requirements, setRequirements] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatusMessage('')
    try {
      await apiRequest('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          clientName,
          email,
          phone,
          photographyType,
          packageName,
          bookingDate,
          bookingTime,
          location,
          requirements,
        }),
      })
      setClientName('')
      setEmail('')
      setPhone('')
      setPhotographyType('')
      setPackageName('')
      setBookingDate('')
      setBookingTime('')
      setLocation('')
      setRequirements('')
      setStatusMessage('Session booked! Our studio admin will confirm and allocate your photographer shortly.')
    } catch (err) {
      setStatusMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel" id="booking-form">

      <h2 className="heading">
        Book a Photography Session
      </h2>

      {packageName && (
        <p className="text-sm text-neutral-300 border border-neutral-700 bg-neutral-950 rounded-lg px-4 py-2 mb-4">
          Selected Package: <span className="text-white font-semibold">{packageName}</span>
        </p>
      )}

      {statusMessage && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {statusMessage}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">

          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Full name"
            className="field"
            required
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="field"
            required
          />

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            className="field"
            required
          />

          <select
            value={photographyType}
            onChange={(e) => setPhotographyType(e.target.value)}
            className="field"
            required
          >
            <option value="">Photography Type</option>
            <option value="Wedding">Wedding</option>
            <option value="Portrait">Portrait</option>
            <option value="Event">Event</option>
            <option value="Fashion">Fashion</option>
            <option value="Product">Product</option>
          </select>

          <div>
            <label>Booking Date</label>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="field"
              required
            />
          </div>

          <div>
            <label>Booking Time</label>
            <input
              type="time"
              value={bookingTime}
              onChange={(e) => setBookingTime(e.target.value)}
              className="field"
              required
            />
          </div>

        </div>

        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Shoot location"
          className="field"
          required
        />

        <textarea
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Additional requirements"
          className="field"
        />

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Booking...' : 'Book Session'}
        </button>

        <button
          type="reset"
          onClick={() => {
            setClientName('')
            setEmail('')
            setPhone('')
            setPhotographyType('')
            setPackageName('')
            setBookingDate('')
            setBookingTime('')
            setLocation('')
            setRequirements('')
          }}
          className="ml-4 text-neutral-400 hover:text-white transition"
        >
          Clear
        </button>

      </form>

    </section>
  )
}

export default BookingForm
