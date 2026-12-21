import { useState } from 'react'
import { apiRequest } from '../api/client'

const Feedback = () => {
  const [clientName, setClientName] = useState('')
  const [targetName, setTargetName] = useState('')
  const [comment, setComment] = useState('')
  const [approvalStatus, setApprovalStatus] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatusMessage('')
    try {
      await apiRequest('/api/feedbacks', {
        method: 'POST',
        body: JSON.stringify({ clientName, targetName, comment, approvalStatus }),
      })
      setClientName('')
      setTargetName('')
      setComment('')
      setApprovalStatus('')
      setStatusMessage('Thank you! Your feedback and approval status have been saved.')
    } catch (err) {
      setStatusMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="panel">

      <h2 className="heading">
        Client Feedback &amp; Approval
      </h2>

      {statusMessage && (
        <p className="border border-neutral-700 bg-neutral-950 text-neutral-200 rounded-lg p-3 mb-4 text-sm">
          {statusMessage}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Client name"
          className="field"
          required
        />

        <input
          type="text"
          value={targetName}
          onChange={(e) => setTargetName(e.target.value)}
          placeholder="Photo or gallery name"
          className="field"
          required
        />

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your feedback"
          className="field"
          required
        />

        <select
          value={approvalStatus}
          onChange={(e) => setApprovalStatus(e.target.value)}
          className="field"
          required
        >
          <option value="">Approval Status</option>
          <option value="Approved">Approved</option>
          <option value="Changes Required">Changes Required</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit" disabled={submitting} className="btn">
          {submitting ? 'Submitting...' : 'Submit Feedback'}
        </button>

      </form>

    </section>
  )
}

export default Feedback
