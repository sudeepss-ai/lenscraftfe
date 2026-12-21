import { useEffect, useState } from 'react'
import { apiRequest } from '../api/client'

const Payments = () => {
  const [records, setRecords] = useState([])
  const [nextIds, setNextIds] = useState({ invoiceNumber: 'LC-INV-2026-104', paymentId: 'PAY-104' })
  const [clientName, setClientName] = useState('')
  const [service, setService] = useState('')
  const [totalAmount, setTotalAmount] = useState('')
  const [amountReceived, setAmountReceived] = useState('')
  const [method, setMethod] = useState('')
  const [status, setStatus] = useState('')
  const [billingDate, setBillingDate] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const loadData = async () => {
    try {
      const [list, ids] = await Promise.all([
        apiRequest('/api/payments', { authRole: 'admin' }),
        apiRequest('/api/payments/next-ids', { authRole: 'admin' }),
      ])
      setRecords(list)
      setNextIds(ids)
    } catch {
      // Ignore transient error
    }
  }

  useEffect(() => {
    let active = true
    Promise.all([
      apiRequest('/api/payments', { authRole: 'admin' }),
      apiRequest('/api/payments/next-ids', { authRole: 'admin' }),
    ])
      .then(([list, ids]) => {
        if (active) {
          setRecords(list)
          setNextIds(ids)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    try {
      const created = await apiRequest('/api/payments', {
        method: 'POST',
        body: JSON.stringify({
          clientName,
          service,
          totalAmount: Number(totalAmount),
          amountReceived: Number(amountReceived),
          method,
          status,
          billingDate,
        }),
        authRole: 'admin',
      })
      setClientName('')
      setService('')
      setTotalAmount('')
      setAmountReceived('')
      setMethod('')
      setStatus('')
      setBillingDate('')
      setMessage(`Recorded ${created.paymentId} and created invoice ${created.invoiceNumber}.`)
      await loadData()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleClear = () => {
    setClientName('')
    setService('')
    setTotalAmount('')
    setAmountReceived('')
    setMethod('')
    setStatus('')
    setBillingDate('')
  }

  return (
    <section className="panel" id="payment-invoice">

      <p className="text-neutral-400 text-xs tracking-widest mb-1">BILLING &amp; RECEIPTS</p>
      <h2 className="heading">
        Payment &amp; Invoice Creation
      </h2>

      {message && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="mb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5">

          <div>
            <label className="block text-sm text-neutral-400 mb-1">
              Unique Invoice Number
            </label>
            <input
              type="text"
              value={nextIds.invoiceNumber}
              readOnly
              className="field text-neutral-300 cursor-not-allowed"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-400 mb-1">
              Payment Reference ID
            </label>
            <input
              type="text"
              value={nextIds.paymentId}
              readOnly
              className="field text-neutral-300 cursor-not-allowed"
              required
            />
          </div>

          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Client name"
            className="field"
            required
          />

          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="field"
            required
          >
            <option value="">Photography Service / Package</option>
            <option value="Portrait Essential">Portrait Essential (₹8,000)</option>
            <option value="Editorial & Street">Editorial &amp; Street (₹18,000)</option>
            <option value="Signature Wedding">Signature Wedding (₹65,000)</option>
          </select>

          <input
            type="number"
            value={totalAmount}
            onChange={(e) => setTotalAmount(e.target.value)}
            placeholder="Total invoice amount (₹)"
            min="0"
            className="field"
            required
          />

          <input
            type="number"
            value={amountReceived}
            onChange={(e) => setAmountReceived(e.target.value)}
            placeholder="Amount received (₹)"
            min="0"
            className="field"
            required
          />

          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="field"
            required
          >
            <option value="">Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="field"
            required
          >
            <option value="">Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Partially Paid">Partially Paid</option>
            <option value="Pending">Pending</option>
          </select>

        </div>

        <label className="block text-sm text-neutral-400 mb-1">
          Payment &amp; Invoice Date
        </label>

        <input
          type="date"
          value={billingDate}
          onChange={(e) => setBillingDate(e.target.value)}
          className="field"
          required
        />

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Saving...' : 'Record Payment & Create Invoice'}
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="ml-4 text-neutral-400 hover:text-white transition cursor-pointer"
        >
          Clear
        </button>

      </form>

      {records.length === 0 ? (
        <p className="empty">No payment and invoice records yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-neutral-800">
              <tr>
                <th className="p-3">Invoice #</th>
                <th className="p-3">Payment ID</th>
                <th className="p-3">Client</th>
                <th className="p-3">Service</th>
                <th className="p-3">Total</th>
                <th className="p-3">Received</th>
                <th className="p-3">Method</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec._id} className="border-b border-neutral-800">
                  <td className="p-3 text-white font-mono text-sm">{rec.invoiceNumber}</td>
                  <td className="p-3 text-neutral-300 font-mono text-sm">{rec.paymentId}</td>
                  <td className="p-3 text-white">{rec.clientName}</td>
                  <td className="p-3 text-neutral-300">{rec.service}</td>
                  <td className="p-3 text-neutral-300">
                    ₹{Number(rec.totalAmount || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-white">
                    ₹{Number(rec.amountReceived || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-neutral-300">{rec.method}</td>
                  <td className="p-3 text-white">{rec.status}</td>
                  <td className="p-3 text-neutral-400">{rec.billingDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </section>
  )
}

export default Payments
