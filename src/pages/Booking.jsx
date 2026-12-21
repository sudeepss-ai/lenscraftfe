import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ExistingPackages from '../components/ExistingPackages'
import BookingForm from '../components/BookingForm'

const Booking = () => {
  const [selectedPackage, setSelectedPackage] = useState(null)

  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg)
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <Navbar />

      <main className="section">

        <h1 className="text-4xl font-bold mb-8">
          Book a Photography Session
        </h1>

        <ExistingPackages onSelectPackage={handleSelectPackage} />
        <BookingForm key={selectedPackage?._id || 'default'} selectedPackage={selectedPackage} />

      </main>

      <Footer />
    </div>
  )
}

export default Booking
